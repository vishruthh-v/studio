
"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { suggestBio } from "@/lib/actions";
import type { UserProfile } from "@/lib/types";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Sparkles } from "lucide-react";

const profileFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  avatarUrl: z.string().url("Please enter a valid URL."),
  bio: z.string().max(160, "Bio must not be longer than 160 characters.").min(10, "Bio must be at least 10 characters long."),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

interface EditProfileSheetProps {
  children: React.ReactNode;
  profile: UserProfile;
  onProfileUpdate: (newProfile: UserProfile) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EditProfileSheet({
  children,
  profile,
  onProfileUpdate,
  open,
  onOpenChange,
}: EditProfileSheetProps) {
  const { toast } = useToast();
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [suggestedBio, setSuggestedBio] = useState("");

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: profile,
    mode: "onChange",
  });

  useEffect(() => {
    form.reset(profile);
  }, [profile, form]);

  async function onSubmit(data: ProfileFormValues) {
    onProfileUpdate({...profile, ...data});
    onOpenChange(false);
    setSuggestedBio("");
    toast({
      title: "Profile Updated",
      description: "Your profile has been successfully updated.",
    });
  }

  async function handleSuggestBio() {
    setIsSuggesting(true);
    setSuggestedBio("");
    try {
      const currentBio = form.getValues("bio");
      const result = await suggestBio({ bio: currentBio });
      setSuggestedBio(result.suggestedBio);
    } catch (error) {
      console.error("Failed to suggest bio:", error);
      toast({
        variant: "destructive",
        title: "AI Suggestion Failed",
        description: "Could not get a suggestion at this time. Please try again.",
      });
    } finally {
      setIsSuggesting(false);
    }
  }
  
  const handleApplySuggestion = () => {
    if (suggestedBio) {
      form.setValue("bio", suggestedBio, { shouldValidate: true });
      setSuggestedBio("");
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>Edit Profile</SheetTitle>
          <SheetDescription>
            Make changes to your profile here. Click save when you're done.
          </SheetDescription>
        </SheetHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Your Name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="avatarUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Avatar URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://example.com/avatar.png" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="bio"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center justify-between">
                    <FormLabel>Bio</FormLabel>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={handleSuggestBio}
                      disabled={isSuggesting}
                    >
                      {isSuggesting ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Sparkles className="mr-2 h-4 w-4" />
                      )}
                      Suggest with AI
                    </Button>
                  </div>
                  <FormControl>
                    <Textarea
                      placeholder="Tell us a little bit about yourself"
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {suggestedBio && (
              <div className="space-y-2 rounded-lg border bg-muted/50 p-4">
                <h4 className="font-semibold">AI Suggestion</h4>
                <p className="text-sm text-muted-foreground">{suggestedBio}</p>
                <Button type="button" size="sm" onClick={handleApplySuggestion}>
                  Apply Suggestion
                </Button>
              </div>
            )}
            
            <SheetFooter>
              <SheetClose asChild>
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </SheetClose>
              <Button type="submit">Save Changes</Button>
            </SheetFooter>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
}
