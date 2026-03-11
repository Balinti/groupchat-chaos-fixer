import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: { projectId: string; weekKey: string } }
) {
  try {
    const { db, APP_SLUG } = await import("@/lib/firebase/client");
    const { collection, getDocs } = await import("firebase/firestore");

    const submissionsRef = collection(
      db,
      `apps/${APP_SLUG}/projects/${params.projectId}/checkins/${params.weekKey}/submissions`
    );
    const snap = await getDocs(submissionsRef);
    const submissions = snap.docs.map((d) => ({ id: d.id, ...d.data() }));

    return NextResponse.json({ submissions, weekKey: params.weekKey });
  } catch (err) {
    console.error("Get digest error:", err);
    return NextResponse.json({ error: "Failed to get digest" }, { status: 500 });
  }
}
