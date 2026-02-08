import { useStore } from "@/lib/store";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Globe } from "lucide-react";

export default function Landing() {
  const { t, language, setLanguage, login } = useStore();
  const [, setLocation] = useLocation();

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    login();
    setLocation('/');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="absolute top-4 right-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setLanguage(language === 'en' ? 'te' : 'en')}
          className="flex items-center gap-2"
        >
          <Globe className="h-4 w-4" />
          {language === 'en' ? 'తెలుగు' : 'English'}
        </Button>
      </div>

      <div className="w-full max-w-sm space-y-8 text-center">
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tighter text-primary">ChitKhata</h1>
          <p className="text-muted-foreground font-medium">Digital Register for Chit Funds</p>
        </div>

        <Card className="border-2 shadow-none text-left">
          <CardContent className="pt-6 space-y-6">
            <form onSubmit={handleAuth} className="space-y-4">
              <div className="space-y-2">
                <Label>{t('phone')}</Label>
                <Input type="tel" placeholder="Enter phone" required className="h-12" />
              </div>
              <div className="space-y-2">
                <Label>{t('password')}</Label>
                <Input type="password" placeholder="Enter password" required className="h-12" />
              </div>
              <Button type="submit" className="w-full h-14 text-xl font-bold mt-4">
                {t('login')}
              </Button>
            </form>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t"></span>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground font-bold">Or</span>
              </div>
            </div>

            <Button variant="outline" className="w-full h-14 text-xl font-bold" onClick={handleAuth}>
              {t('createAccount')}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
