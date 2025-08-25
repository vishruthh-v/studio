
"use client";

import { useState, useEffect } from "react";
import type { UserProfile } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Edit, Share2, Download, LogOut } from "lucide-react";
import { EditProfileSheet } from "@/components/edit-profile-sheet";
import { useToast } from "@/hooks/use-toast";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useAuthState } from "react-firebase-hooks/auth";
import { Skeleton } from "@/components/ui/skeleton";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import Profile from "@/components/profile";

export default function ProfilePage() {
  const [user, loading] = useAuthState(auth);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const { toast } = useToast();
  const router = useRouter();


  useEffect(() => {
    if (user) {
      const fetchProfile = async () => {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProfile(docSnap.data() as UserProfile);
        } else {
          console.log("No such document!");
        }
      };
      fetchProfile();
    }
  }, [user]);

  const handleProfileUpdate = async (newProfile: UserProfile) => {
    if (user) {
      const docRef = doc(db, "users", user.uid);
      await setDoc(docRef, newProfile, { merge: true });
      setProfile(newProfile);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: "Link Copied",
      description: "Profile URL has been copied to your clipboard.",
    });
  };

  const handleDownloadResume = () => {
    toast({
        title: "Resume Download",
        description: "Your resume would start downloading now.",
    });
  }

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  };

  if (loading || !profile) {
     return (
      <main className="flex flex-1 flex-col p-4 md:p-6">
        <div className="mx-auto grid w-full max-w-7xl gap-12">
          <Skeleton className="h-80 w-full rounded-none" />
          <Skeleton className="h-96 w-full rounded-none" />
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
              <Skeleton className="h-64 w-full rounded-2xl" />
              <Skeleton className="h-64 w-full rounded-2xl" />
            </div>
            <div className="space-y-8">
              <Skeleton className="h-48 w-full rounded-2xl" />
              <Skeleton className="h-96 w-full rounded-2xl" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <>
      <div className="p-4 md:p-8 w-full max-w-7xl mx-auto flex justify-end">
        <div className="flex gap-2 flex-shrink-0">
          <EditProfileSheet
            profile={profile}
            onProfileUpdate={handleProfileUpdate}
            open={isSheetOpen}
            onOpenChange={setIsSheetOpen}
          >
            <Button>
              <Edit className="mr-2 h-4 w-4" /> Edit Profile
            </Button>
          </EditProfileSheet>
          <Button variant="outline" onClick={handleShare}>
            <Share2 className="mr-2 h-4 w-4" /> Share
          </Button>
          <Button variant="outline" onClick={handleDownloadResume}>
            <Download className="mr-2 h-4 w-4" /> Download Resume
          </Button>
           <Button variant="destructive" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" /> Logout
          </Button>
        </div>
      </div>
      <Profile profile={profile} />
    </>
  );
}
