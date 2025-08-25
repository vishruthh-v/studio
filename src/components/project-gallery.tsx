
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    id: 1,
    title: "E-commerce Platform",
    description: "A full-stack e-commerce solution with a custom CMS and payment integration.",
    imageUrl: "https://placehold.co/600x400.png",
    tags: ["Next.js", "Stripe", "GraphQL"],
    dataAiHint: "website shopping cart",
  },
  {
    id: 2,
    title: "Mobile Banking App",
    description: "A sleek and secure mobile app for managing personal finances on the go.",
    imageUrl: "https://placehold.co/600x400.png",
    tags: ["React Native", "Firebase", "Biometrics"],
    dataAiHint: "mobile finance app",
  },
  {
    id: 3,
    title: "Data Visualization Dashboard",
    description: "An interactive dashboard for visualizing complex business intelligence data.",
    imageUrl: "https://placehold.co/600x400.png",
    tags: ["React", "D3.js", "REST API"],
    dataAiHint: "analytics dashboard charts",
  },
  {
    id: 4,
    title: "SaaS Landing Page",
    description: "A high-converting landing page for a new software-as-a-service product.",
    imageUrl: "https://placehold.co/600x400.png",
    tags: ["Gatsby", "Contentful", "A/B Testing"],
    dataAiHint: "saas startup website",
  },
    {
    id: 5,
    title: "AI-Powered Chatbot",
    description: "A smart chatbot that improves customer support response times by 40%.",
    imageUrl: "https://placehold.co/600x400.png",
    tags: ["Genkit", "Dialogflow", "Node.js"],
    dataAiHint: "ai chatbot interface",
  },
];

export function ProjectGallery() {
  return (
    <div className="w-full space-y-8">
      <h2 className="text-3xl font-bold text-center">Featured Projects</h2>
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {projects.map((project) => (
            <CarouselItem key={project.id} className="md:basis-1/2 lg:basis-1/3">
              <div className="p-1">
                <Card className="overflow-hidden group shadow-lg rounded-2xl glass-effect h-full flex flex-col transition-all duration-300 hover:shadow-2xl hover:border-primary/20">
                  <CardContent className="p-0 flex flex-col flex-grow">
                    <div className="relative h-56">
                       <Image
                        src={project.imageUrl}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={project.dataAiHint}
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                      <p className="text-muted-foreground mb-4 h-12 flex-grow">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mt-auto">
                        {project.tags.map((tag) => (
                          <Badge key={tag} variant="secondary">{tag}</Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="ml-14" />
        <CarouselNext className="mr-14" />
      </Carousel>
    </div>
  );
}
