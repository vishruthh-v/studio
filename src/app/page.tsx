
import { redirect } from "next/navigation";
import { getAuth, getDb } from "@/lib/firebase-admin"; // Using admin SDK for server-side auth
import { cookies } from "next/headers";
import ProfilePage from "@/components/profile-page";
import type { UserProfile } from "@/lib/types";

async function getProfile(uid: string): Promise<UserProfile | null> {
    const db = getDb();
    if (!db) return null;

    const docRef = db.collection("users").doc(uid);
    const docSnap = await docRef.get();
    if (docSnap.exists) {
        return docSnap.data() as UserProfile;
    }
    return null;
}

function ServerConfigurationError() {
  return (
    <div className="flex flex-1 items-center justify-center p-8">
      <div className="w-full max-w-lg rounded-lg border border-destructive bg-destructive/10 p-8 text-center text-destructive">
        <h1 className="text-2xl font-bold">Server Configuration Error</h1>
        <p className="mt-4">
          The Firebase Admin credentials are not configured correctly on the server. Please ensure the <code>FIREBASE_SERVICE_ACCOUNT</code> environment variable is set.
        </p>
        <p className="mt-2 text-sm">
          The application will not function correctly until this is resolved.
        </p>
      </div>
    </div>
  )
}

export default async function Home() {
  const sessionCookie = cookies().get("session")?.value;
  const auth = getAuth();

  if (!auth) {
    return <ServerConfigurationError />;
  }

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
      // This could happen if the db is unavailable or the user document is missing
      const db = getDb();
      if (!db) return <ServerConfigurationError />;

      console.error("Profile not found for user:", decodedClaims.uid);
      return redirect("/login");
  }

  return (
    <main className="flex flex-1 flex-col">
       <ProfilePage initialProfile={profile} uid={decodedClaims.uid} />
    </main>
  );
}
