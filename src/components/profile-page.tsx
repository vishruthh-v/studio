
"use client";

import { useState, useEffect } from "react";
import type { UserProfile } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Edit, Share2, Download, Briefcase, GraduationCap, Building, Mail, ArrowRight, LogOut } from "lucide-react";
import { EditProfileSheet } from "@/components/edit-profile-sheet";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { ActivityFeed } from "@/components/activity-feed";
import Link from "next/link";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useAuthState } from "react-firebase-hooks/auth";
import { Skeleton } from "@/components/ui/skeleton";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";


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
    <div className="grid w-full max-w-7xl mx-auto gap-8 p-4 md:p-8">
      <Card className="overflow-hidden shadow-xl glass-effect">
        <div className="relative">
          <Image
            src="https://placehold.co/1600x400.png"
            alt="Cover image"
            width={1600}
            height={400}
            className="w-full h-48 md:h-64 object-cover"
            data-ai-hint="fantasy landscape"
          />
          <div className="absolute top-24 md:top-40 left-6 md:left-10">
            <Avatar className="h-24 w-24 md:h-32 md:w-32 border-4 border-background">
              <AvatarImage src={profile.avatarUrl} alt={profile.name} data-ai-hint="woman portrait" />
              <AvatarFallback>{profile.name.substring(0, 2)}</AvatarFallback>
            </Avatar>
          </div>
        </div>
        
        <CardContent className="pt-16 md:pt-20">
          <div className="flex flex-col md:flex-row justify-between items-start gap-4">
            <div className="flex-grow">
              <h1 className="text-3xl md:text-4xl font-bold">{profile.name}</h1>
              <p className="mt-2 text-muted-foreground max-w-2xl">{profile.bio}</p>
            </div>
            <div className="flex gap-2 flex-shrink-0 mt-4 md:mt-0">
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
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
            <Card className="glass-effect">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-2xl font-bold"><Briefcase className="w-7 h-7" /> Professional Experience</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-6">
                        {profile.experience?.map((exp, index) => (
                            <div key={index} className="flex gap-4">
                                <div className="bg-primary/10 p-3 rounded-full h-fit">
                                    <Building className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">{exp.role}</h3>
                                    <p className="font-semibold text-primary/90">{exp.company}</p>
                                    <p className="text-sm text-muted-foreground">{exp.period}</p>
                                    <p className="mt-2 text-muted-foreground">{exp.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <Card className="glass-effect">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-2xl font-bold"><GraduationCap className="w-7 h-7" /> Education</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-6">
                        {profile.education?.map((edu, index) => (
                            <div key={index} className="flex gap-4">
                               <div className="bg-primary/10 p-3 rounded-full h-fit">
                                    <GraduationCap className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">{edu.institution}</h3>
                                    <p className="font-semibold text-primary/90">{edu.degree}</p>
                                    <p className="text-sm text-muted-foreground">{edu.period}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>

        <div className="space-y-8">
            <Card className="glass-effect">
                <CardHeader>
                    <CardTitle className="text-2xl font-bold">Skills & Expertise</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-2">
                        {profile.skills?.map(skill => (
                            <Badge key={skill} variant="secondary" className="text-sm py-1 px-3 rounded-full">{skill}</Badge>
                        ))}
                    </div>
                </CardContent>
            </Card>
            <Card className="glass-effect">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl font-bold">
                  <Mail className="w-7 h-7" /> Contact Me
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  I'm always open to discussing new projects or opportunities.
                </p>
                <Button asChild>
                  <Link href="/contact">
                    Get in Touch <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
            <ActivityFeed />
        </div>
      </div>
    </div>
  );
}
