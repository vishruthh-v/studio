
"use client";

import { useState } from "react";
import type { UserProfile } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Edit, Share2 } from "lucide-react";
import { EditProfileSheet } from "@/components/edit-profile-sheet";
import { ActivityFeed } from "@/components/activity-feed";
import { useToast } from "@/hooks/use-toast";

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

  return (
    <div className="mx-auto grid w-full max-w-4xl gap-8">
      <Card className="overflow-hidden shadow-sm">
        <CardContent className="p-6">
          <div className="flex flex-col items-start gap-6 sm:flex-row">
            <Avatar className="h-24 w-24 border sm:h-32 sm:w-32">
              <AvatarImage src={profile.avatarUrl} alt={profile.name} data-ai-hint="profile picture" />
              <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="text-2xl font-bold sm:text-3xl">{profile.name}</h1>
              <p className="mt-2 text-muted-foreground">{profile.bio}</p>
              <div className="mt-4 flex gap-2">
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
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      <ActivityFeed />
    </div>
  );
}
