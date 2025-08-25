
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const activities = [
  {
    id: 1,
    title: "Posted a new project: 'Minimalist Portfolio Template'",
    description: "Just launched a new template on the marketplace. It's built with Next.js and Tailwind CSS, focusing on performance and clean design. Check it out!",
    timestamp: "2 days ago",
    link: "#",
    dataAiHint: "code project",
  },
  {
    id: 2,
    title: "Wrote a new article: 'The Art of Subtle Animations'",
    description: "Exploring how small, well-placed animations can significantly improve user experience without being distracting. A deep dive into CSS transitions and performance.",
    timestamp: "5 days ago",
    link: "#",
    dataAiHint: "design article",
  },
  {
    id: 3,
    title: "Updated profile picture",
    description: "A fresh look for a new season!",
    timestamp: "1 week ago",
    link: "#",
    dataAiHint: "profile update",
  },
];

export function ActivityFeed() {
  return (
    <Card className="shadow-lg rounded-2xl glass-effect transition-all duration-300 hover:shadow-2xl hover:border-primary/20">
        <CardHeader>
            <CardTitle className="text-2xl font-bold">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="space-y-6">
                {activities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-4">
                        <Avatar className="h-10 w-10 border">
                            <AvatarImage src="https://placehold.co/40x40.png" alt="User Avatar" data-ai-hint={activity.dataAiHint}/>
                            <AvatarFallback>VH</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <p className="font-semibold text-sm">{activity.title}</p>
                            <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
                            <p className="text-sm text-muted-foreground mt-1">{activity.description}</p>
                             <a href={activity.link} className="text-xs font-semibold text-primary hover:underline mt-1 inline-block">View Details</a>
                        </div>
                    </div>
                ))}
            </div>
        </CardContent>
    </Card>
  );
}
