import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { firebaseConfig, APP_SLUG } from "./config";

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app);

export { APP_SLUG };

export async function trackLogin(uid: string, displayName: string, email: string) {
  try {
    const { doc, setDoc, serverTimestamp } = await import("firebase/firestore");
    const loginRef = doc(db, "logins", `${APP_SLUG}_${uid}`);
    await setDoc(
      loginRef,
      {
        uid,
        displayName,
        email,
        app: APP_SLUG,
        lastLogin: serverTimestamp(),
      },
      { merge: true }
    );

    const userRef = doc(db, "users", uid);
    await setDoc(
      userRef,
      {
        uid,
        displayName,
        email,
        lastSeen: serverTimestamp(),
      },
      { merge: true }
    );
  } catch (err) {
    console.error("trackLogin error:", err);
  }
}

export async function saveRating(uid: string, rating: number, comment: string) {
  try {
    const { doc, setDoc, serverTimestamp } = await import("firebase/firestore");
    const ref = doc(db, "ratings", `${APP_SLUG}_${uid}`);
    await setDoc(ref, {
      uid,
      app: APP_SLUG,
      rating,
      comment,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    console.error("saveRating error:", err);
  }
}
