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

      <div className="w-full max-w-[320px] space-y-6 text-center">
        <div className="space-y-1">
          <h1 className="text-3xl font-black tracking-tighter text-primary">ChitKhata</h1>
          <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Digital Register</p>
        </div>

        <Card className="border shadow-none text-left">
          <CardContent className="pt-6 space-y-4">
            <form onSubmit={handleAuth} className="space-y-3">
              <div className="space-y-1">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{t('phone')}</Label>
                <Input type="tel" placeholder="9876543210" required className="h-9 text-sm" />
              </div>
              <div className="space-y-1">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{t('password')}</Label>
                <Input type="password" placeholder="••••••••" required className="h-9 text-sm" />
              </div>
              <Button type="submit" className="w-full h-10 text-sm font-bold mt-2">
                {t('login')}
              </Button>
            </form>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t"></span>
              </div>
              <div className="relative flex justify-center text-[10px] uppercase">
                <span className="bg-background px-2 text-muted-foreground font-black">Or</span>
              </div>
            </div>

            <Button variant="outline" className="w-full h-10 text-sm font-bold" onClick={handleAuth}>
              {t('createAccount')}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
