
"use client";

import { useState } from "react";
import type { UserProfile } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Edit, Share2, Download, Briefcase, GraduationCap, Building, Mail, ArrowRight } from "lucide-react";
import { EditProfileSheet } from "@/components/edit-profile-sheet";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { ActivityFeed } from "@/components/activity-feed";
import Link from "next/link";

const initialProfile: UserProfile = {
  name: "Vishruth H V",
  bio: "UI/UX Designer & Frontend Developer. Passionate about creating beautiful, functional, and user-centered digital experiences. Let's connect!",
  avatarUrl: "https://placehold.co/128x128.png",
};

const experience = [
    {
        role: "Senior UI/UX Designer",
        company: "Tech Solutions Inc.",
        period: "2020 - Present",
        description: "Led the design of a new flagship product, resulting in a 25% increase in user engagement. Collaborated with cross-functional teams to deliver high-quality design solutions."
    },
    {
        role: "Frontend Developer",
        company: "Innovate Co.",
        period: "2018 - 2020",
        description: "Developed and maintained responsive websites and web applications using modern frontend technologies."
    }
]

const education = [
    {
        institution: "University of Design",
        degree: "Master of Arts in Interaction Design",
        period: "2016 - 2018"
    },
    {
        institution: "State University",
        degree: "Bachelor of Science in Computer Science",
        period: "2012 - 2016"
    }
]

const skills = ["UI/UX Design", "Figma", "React", "Next.js", "Tailwind CSS", "TypeScript", "Prototyping", "User Research"];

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
    toast({
        title: "Resume Download",
        description: "Your resume would start downloading now.",
    });
  }

  return (
    <div className="grid w-full gap-8">
      <Card className="overflow-hidden shadow-xl rounded-none glass-effect transition-all duration-300 hover:shadow-2xl hover:border-primary/20">
        <div className="relative">
          <Image
            src="https://placehold.co/1600x400.png"
            alt="Cover image"
            width={1600}
            height={400}
            className="w-full h-48 md:h-64 object-cover"
            data-ai-hint="abstract background"
          />
          <div className="absolute top-24 md:top-40 left-6 md:left-10">
            <Avatar className="h-24 w-24 md:h-32 md:w-32 border-4 border-background">
              <AvatarImage src={profile.avatarUrl} alt={profile.name} data-ai-hint="profile picture" />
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

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
            <Card className="shadow-lg rounded-2xl glass-effect transition-all duration-300 hover:shadow-2xl hover:border-primary/20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-2xl font-bold"><Briefcase className="w-7 h-7" /> Professional Experience</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-6">
                        {experience.map((exp, index) => (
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

            <Card className="shadow-lg rounded-2xl glass-effect transition-all duration-300 hover:shadow-2xl hover:border-primary/20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-2xl font-bold"><GraduationCap className="w-7 h-7" /> Education</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-6">
                        {education.map((edu, index) => (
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
            <Card className="shadow-lg rounded-2xl glass-effect transition-all duration-300 hover:shadow-2xl hover:border-primary/20">
                <CardHeader>
                    <CardTitle className="text-2xl font-bold">Skills & Expertise</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-2">
                        {skills.map(skill => (
                            <Badge key={skill} variant="secondary" className="text-sm py-1 px-3 rounded-full">{skill}</Badge>
                        ))}
                    </div>
                </CardContent>
            </Card>
            <Card className="shadow-lg rounded-2xl glass-effect transition-all duration-300 hover:shadow-2xl hover:border-primary/20">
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
