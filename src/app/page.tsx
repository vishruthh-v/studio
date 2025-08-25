
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ProfilePage from "@/components/profile-page";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "@/lib/firebase";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MailWarning, LogOut } from "lucide-react";
import { signOut } from "firebase/auth";

export default function Home() {
  const router = useRouter();
  const [user, loading] = useAuthState(auth);

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [user, loading, router]);
  
  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  };

  if (loading || !user) {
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

  if (user && !user.emailVerified) {
    return (
      <main className="flex flex-1 items-center justify-center p-4">
        <Card className="w-full max-w-md text-center glass-effect">
          <CardHeader>
            <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
              <MailWarning className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold">Verify Your Email</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6">
              A verification link has been sent to <strong>{user.email}</strong>.
              Please check your inbox and click the link to activate your account.
            </p>
            <div className="flex justify-center gap-4">
                <Button onClick={() => window.location.reload()}>I've Verified My Email</Button>
                <Button variant="outline" onClick={handleLogout}><LogOut className="mr-2 h-4 w-4"/> Logout</Button>
            </div>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="flex flex-1 flex-col">
      <ProfilePage />
    </main>
  );
}
