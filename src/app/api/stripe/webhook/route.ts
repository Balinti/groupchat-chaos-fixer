import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!stripeSecretKey || !webhookSecret) {
    return NextResponse.json({ error: "Stripe not configured" }, { status: 503 });
  }

  try {
    const body = await request.text();
    const signature = request.headers.get("stripe-signature");

    if (!signature) {
      return NextResponse.json({ error: "No signature" }, { status: 400 });
    }

    const Stripe = (await import("stripe")).default;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const stripe = new Stripe(stripeSecretKey, { apiVersion: "2025-01-27.acacia" as any });

    const event = stripe.webhooks.constructEvent(body, signature, webhookSecret);

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as { customer_email?: string; mode?: string };
        const email = session.customer_email;
        const mode = session.mode; // subscription or payment

        if (email) {
          // Store subscription in Firestore
          const { db, APP_SLUG } = await import("@/lib/firebase/client");
          const { collection, query, where, getDocs, doc, setDoc, serverTimestamp } = await import("firebase/firestore");

          // Find user by email
          const usersRef = collection(db, "users");
          const q = query(usersRef, where("email", "==", email));
          const snapshot = await getDocs(q);

          if (!snapshot.empty) {
            const uid = snapshot.docs[0].id;
            const subRef = doc(db, `apps/${APP_SLUG}/subscriptions`, uid);
            await setDoc(
              subRef,
              {
                uid,
                email,
                plan: mode === "payment" ? "pro_semester" : "pro_monthly",
                active: true,
                createdAt: serverTimestamp(),
              },
              { merge: true }
            );
          }
        }
        break;
      }

      case "customer.subscription.deleted": {
        // Handle cancellation
        break;
      }
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("Webhook error:", err);
    return NextResponse.json({ error: "Webhook failed" }, { status: 400 });
  }
}
