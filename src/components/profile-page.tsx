
"use client";

import { useState } from "react";
import type { UserProfile } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Edit, Share2, Download } from "lucide-react";
import { EditProfileSheet } from "@/components/edit-profile-sheet";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";

const initialProfile: UserProfile = {
  name: "Alex Doe",
  bio: "UI/UX Designer & Frontend Developer. Passionate about creating beautiful, functional, and user-centered digital experiences. Let's connect!",
  avatarUrl: "https://placehold.co/128x128.png",
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const { toast } = useToast();

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: "Link Copied",
      description: "Profile URL has been copied to your clipboard.",
    });
  };

  const handleDownloadResume = () => {
    // In a real application, you would link to your actual resume file.
    // For this example, we'll just show a toast.
    toast({
        title: "Resume Download",
        description: "Your resume would start downloading now.",
    });
  }

  return (
    <div className="mx-auto grid w-full max-w-5xl gap-12">
      <Card className="overflow-hidden shadow-xl rounded-2xl">
        <div className="relative">
          <Image
            src="https://placehold.co/1200x400.png"
            alt="Cover image"
            width={1200}
            height={400}
            className="w-full h-48 object-cover"
            data-ai-hint="abstract background"
          />
          <div className="absolute top-24 left-10">
            <Avatar className="h-32 w-32 border-4 border-background">
              <AvatarImage src={profile.avatarUrl} alt={profile.name} data-ai-hint="profile picture" />
              <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
            </Avatar>
          </div>
        </div>
        
        <CardContent className="pt-20 p-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold">{profile.name}</h1>
              <p className="mt-2 text-muted-foreground max-w-lg">{profile.bio}</p>
            </div>
            <div className="flex gap-2">
              <EditProfileSheet
                profile={profile}
                onProfileUpdate={setProfile}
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
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
