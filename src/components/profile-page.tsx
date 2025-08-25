
"use client";

import { useState, useEffect } from "react";
import type { UserProfile } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Edit, Share2, Download, LogOut } from "lucide-react";
import { EditProfileSheet } from "@/components/edit-profile-sheet";
import { useToast } from "@/hooks/use-toast";
import { db } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import Profile from "@/components/profile";
import { signOut } from "@/lib/actions";

interface ProfilePageProps {
  initialProfile: UserProfile;
  uid: string;
}

export default function ProfilePage({ initialProfile, uid }: ProfilePageProps) {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  // The profile is now passed from the server, so no need for client-side fetching.
  // The state is kept to handle optimistic updates from the Edit Profile sheet.
  useEffect(() => {
    setProfile(initialProfile);
  }, [initialProfile]);


  const handleProfileUpdate = async (newProfile: UserProfile) => {
    const docRef = doc(db, "users", uid);
    await setDoc(docRef, newProfile, { merge: true });
    setProfile(newProfile); // Optimistic update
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
    await signOut();
    router.push('/login');
  };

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
      {/* Profile is a server component, but since its content is static,
      it's fine to render it inside a client component here.
      The data is passed down as a prop from the parent server component (Home page) */}
      <Profile profile={profile} />
    </>
  );
}
