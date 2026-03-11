import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: { projectId: string } }
) {
  try {
    const { db, APP_SLUG } = await import("@/lib/firebase/client");
    const { doc, getDoc, collection, getDocs } = await import("firebase/firestore");

    const projectRef = doc(db, `apps/${APP_SLUG}/projects`, params.projectId);
    const projectSnap = await getDoc(projectRef);

    if (!projectSnap.exists()) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    const itemsRef = collection(db, `apps/${APP_SLUG}/projects/${params.projectId}/items`);
    const itemsSnap = await getDocs(itemsRef);
    const items = itemsSnap.docs.map((d) => ({ id: d.id, ...d.data() }));

    const decisionsRef = collection(db, `apps/${APP_SLUG}/projects/${params.projectId}/decisions`);
    const decisionsSnap = await getDocs(decisionsRef);
    const decisions = decisionsSnap.docs.map((d) => ({ id: d.id, ...d.data() }));

    return NextResponse.json({
      project: { id: projectSnap.id, ...projectSnap.data() },
      items,
      decisions,
    });
  } catch (err) {
    console.error("Get project error:", err);
    return NextResponse.json({ error: "Failed to get project" }, { status: 500 });
  }
}
