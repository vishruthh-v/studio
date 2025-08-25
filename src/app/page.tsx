import { PersonaIcon } from "@/components/icons";
import ProfilePage from "@/components/profile-page";
import { ThemeToggleButton } from "@/components/theme-toggle-button";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
        <nav className="flex w-full items-center gap-2">
            <a href="#" className="flex items-center gap-2 font-semibold">
              <PersonaIcon className="h-6 w-6" />
              <span className="">Persona</span>
            </a>
            <div className="ml-auto">
              <ThemeToggleButton />
            </div>
        </nav>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <ProfilePage />
      </main>
    </div>
  );
}
