
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Github } from "lucide-react";

const projects = [
  {
    title: "E-commerce Platform",
    description: "A full-featured e-commerce site with a custom CMS, payment gateway integration, and a user-friendly interface built with Next.js and Stripe.",
    imageUrl: "https://placehold.co/600x400.png",
    dataAiHint: "online store",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Data Visualization Dashboard",
    description: "An interactive dashboard for visualizing complex datasets, created with React and D3.js, providing real-time analytics and reporting.",
    imageUrl: "https://placehold.co/600x400.png",
    dataAiHint: "analytics dashboard",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Mobile Fitness App",
    description: "A cross-platform mobile app for tracking workouts and nutrition. Built with React Native, it includes social features and personalized plans.",
    imageUrl: "https://placehold.co/600x400.png",
    dataAiHint: "mobile app",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "SaaS Project Management Tool",
    description: "A collaborative tool to help teams manage tasks, track progress, and communicate effectively, featuring a real-time Kanban board.",
    imageUrl: "https://placehold.co/600x400.png",
    dataAiHint: "team collaboration",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Personal Blog Platform",
    description: "A clean, minimalist blogging platform with a focus on readability and performance, built with Astro and Markdown.",
    imageUrl: "https://placehold.co/600x400.png",
    dataAiHint: "writing blog",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "AI-Powered Chatbot",
    description: "An intelligent chatbot for customer service, integrated with a proprietary AI model to provide instant, helpful responses.",
    imageUrl: "https://placehold.co/600x400.png",
    dataAiHint: "robot assistant",
    liveUrl: "#",
    githubUrl: "#",
  },
];

export default function ProjectsPage() {
  return (
    <main className="flex-1 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold">My Projects</h1>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                Here is a selection of my recent work. Each project showcases my skills in design, development, and problem-solving.
            </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="shadow-lg rounded-2xl glass-effect flex flex-col">
              <CardHeader>
                <div className="relative aspect-video rounded-lg overflow-hidden mb-4">
                    <Image
                        src={project.imageUrl}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-300 hover:scale-105"
                        data-ai-hint={project.dataAiHint}
                    />
                </div>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow" />
              <CardFooter className="flex justify-between">
                <Button asChild>
                  <Link href={project.liveUrl}>
                    Live Demo <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href={project.githubUrl}>
                    <Github className="mr-2 h-4 w-4" /> GitHub
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
}
