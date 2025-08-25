
import { redirect } from "next/navigation";
import { getAuth, getDb } from "@/lib/firebase-admin"; // Using admin SDK for server-side auth
import { cookies } from "next/headers";
import ProfilePage from "@/components/profile-page";
import type { UserProfile } from "@/lib/types";

async function getProfile(uid: string): Promise<UserProfile | null> {
    const db = getDb();
    const docRef = db.collection("users").doc(uid);
    const docSnap = await docRef.get();
    if (docSnap.exists) {
        return docSnap.data() as UserProfile;
    }
    return null;
}

export default async function Home() {
  const sessionCookie = cookies().get("session")?.value;
  const auth = getAuth();

  if (!sessionCookie) {
    return redirect("/login");
  }

  let decodedClaims;
  try {
    decodedClaims = await auth.verifySessionCookie(sessionCookie, true);
  } catch (error) {
    console.error("Session cookie verification failed:", error);
    // If verification fails, treat as logged out and redirect
    cookies().delete("session");
    return redirect("/login");
  }
  
  if (!decodedClaims.email_verified) {
     return redirect("/verify-email"); // Or a dedicated page for this
  }

  const profile = await getProfile(decodedClaims.uid);

  if (!profile) {
      // This case should ideally not happen for a logged-in user
      // Maybe redirect to a profile-creation page or show an error
      console.error("Profile not found for user:", decodedClaims.uid);
      return redirect("/login");
  }

  return (
    <main className="flex flex-1 flex-col">
       <ProfilePage initialProfile={profile} uid={decodedClaims.uid} />
    </main>
  );
}
