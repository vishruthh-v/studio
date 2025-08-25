
import type { UserProfile } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, GraduationCap, Building, Mail, ArrowRight } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { ActivityFeed } from "@/components/activity-feed";
import Link from "next/link";
import { Button } from "./ui/button";

interface ProfileProps {
  profile: UserProfile;
}

// This is now a Server Component and receives data fetched from the server
export default function Profile({ profile }: ProfileProps) {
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
            {/* Action buttons are in the parent client component (ProfilePage) */}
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
