
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, Linkedin, Github } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="flex flex-1 items-center justify-center p-4 md:p-8">
      <Card className="w-full max-w-lg shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-4">
            <Mail className="h-6 w-6 text-muted-foreground" />
            <div>
              <p className="font-semibold">Email</p>
              <a href="mailto:alex.doe@example.com" className="text-primary hover:underline">
                alex.doe@example.com
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Phone className="h-6 w-6 text-muted-foreground" />
            <div>
              <p className="font-semibold">Phone</p>
              <p className="text-muted-foreground">(123) 456-7890</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Linkedin className="h-6 w-6 text-muted-foreground" />
            <div>
              <p className="font-semibold">LinkedIn</p>
              <a href="#" className="text-primary hover:underline">
                linkedin.com/in/alexdoe
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Github className="h-6 w-6 text-muted-foreground" />
            <div>
              <p className="font-semibold">GitHub</p>
              <a href="#" className="text-primary hover:underline">
                github.com/alexdoe
              </a>
            </div>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
