
"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { UserPlus } from "lucide-react";
import { auth, db } from "@/lib/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import Link from 'next/link';

const registerFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

type RegisterFormValues = z.infer<typeof registerFormSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const { toast } = useToast();
  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: RegisterFormValues) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
      const user = userCredential.user;

      // Create a document in Firestore for the new user
      await setDoc(doc(db, "users", user.uid), {
        name: data.name,
        email: data.email,
        bio: "UI/UX Designer & Frontend Developer. Passionate about creating beautiful, functional, and user-centered digital experiences. Let's connect!",
        avatarUrl: "https://placehold.co/128x128.png",
        skills: ["UI/UX Design", "Figma", "React", "Next.js", "Tailwind CSS", "TypeScript", "Prototyping", "User Research"],
        experience: [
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
        ],
        education: [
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
      });

      router.push("/");
    } catch (error) {
      console.error("Failed to register:", error);
      toast({
        variant: "destructive",
        title: "Registration Failed",
        description: "This email might already be in use. Please try another.",
      });
    }
  }

  return (
    <main className="flex flex-1 items-center justify-center p-4 md:p-8">
      <Card className="w-full max-w-sm glass-effect">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
            <UserPlus className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-2xl">Create an Account</CardTitle>
          <CardDescription>Enter your details to get started.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
               <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Your Name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input placeholder="your.email@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="••••••••" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full text-lg py-6">
                Register
              </Button>
            </form>
          </Form>
           <p className="mt-4 text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="/login" className="text-primary hover:underline">
              Sign In
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
