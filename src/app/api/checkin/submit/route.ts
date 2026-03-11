import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { projectId, weekKey, name, completed, blocked, nextSteps, uid } = await request.json();

    if (!projectId || !weekKey || !name || !completed) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Save to Firestore
    try {
      const { db, APP_SLUG } = await import("@/lib/firebase/client");
      const { doc, setDoc, serverTimestamp } = await import("firebase/firestore");

      const submissionId = `${uid || "anon"}_${Date.now()}`;
      const ref = doc(
        db,
        `apps/${APP_SLUG}/projects/${projectId}/checkins/${weekKey}/submissions`,
        submissionId
      );

      await setDoc(ref, {
        projectId,
        weekKey,
        name,
        completed,
        blocked: blocked || "",
        nextSteps: nextSteps || "",
        uid: uid || null,
        submittedAt: serverTimestamp(),
      });
    } catch (dbErr) {
      console.error("Firestore save error:", dbErr);
      // Continue even if Firestore fails
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Checkin submit error:", err);
    return NextResponse.json({ error: "Submission failed" }, { status: 500 });
  }
}
