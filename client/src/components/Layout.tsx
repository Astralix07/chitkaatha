import { useStore } from "@/lib/store";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Globe, ArrowLeft, Home } from "lucide-react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { language, setLanguage, t } = useStore();
  const [location] = useLocation();

  const isHome = location === '/';

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <header className="border-b border-border bg-white sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {!isHome && (
              <Link href="/">
                <Button variant="ghost" size="icon" className="mr-1">
                  <ArrowLeft className="h-6 w-6" />
                </Button>
              </Link>
            )}
            <div>
              <h1 className="text-xl font-bold tracking-tight text-primary flex items-center gap-2">
                 ChitKhata
              </h1>
              <p className="text-xs text-muted-foreground font-medium">Digital Register</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLanguage(language === 'en' ? 'te' : 'en')}
              className="flex items-center gap-2 font-semibold"
            >
              <Globe className="h-4 w-4" />
              {language === 'en' ? 'తెలుగు' : 'English'}
            </Button>
          </div>
        </div>
      </header>
      
      <main className="flex-1 container mx-auto px-4 py-6 max-w-4xl">
        {children}
      </main>
      
      <footer className="py-6 text-center text-sm text-muted-foreground border-t border-border mt-auto bg-muted/20">
        <p>© 2025 ChitKhata. Simple & Secure.</p>
      </footer>
    </div>
  );
}
