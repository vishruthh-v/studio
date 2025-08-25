
import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { ThemeProvider } from '@/components/theme-provider';
import Link from 'next/link';
import { ThemeToggleButton } from '@/components/theme-toggle-button';
import { Cormorant_Garamond } from 'next/font/google'

const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ["300", "400", "500", "600", "700"], variable: '--font-cormorant' })

export const metadata: Metadata = {
  title: 'Persona',
  description: 'Your modern personal profile.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${cormorant.variable} font-body antialiased bg-background`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-screen w-full flex-col">
            <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6 z-50">
              <nav className="flex w-full items-center gap-4">
                <div className="flex items-center gap-4 ml-auto">
                  <Link href="/" className="text-sm font-medium hover:underline underline-offset-4">
                    Home
                  </Link>
                  <Link href="/projects" className="text-sm font-medium hover:underline underline-offset-4">
                    Projects
                  </Link>
                  <Link href="/contact" className="text-sm font-medium hover:underline underline-offset-4">
                    Contact
                  </Link>
                  <ThemeToggleButton />
                </div>
              </nav>
            </header>
            {children}
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
