import Layout from "@/components/Layout";
import { useStore, Chit } from "@/lib/store";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function ViewChits() {
  const { t, chits } = useStore();

  return (
    <Layout>
      <div className="space-y-4">
        <h2 className="text-2xl font-bold mb-4 bilingual-text">
          <span>{t('viewChits')}</span>
          <span className="bilingual-secondary text-lg">Your Groups</span>
        </h2>

        {chits.length === 0 ? (
          <div className="text-center py-10 bg-muted/20 rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground mb-4">{t('noChits')}</p>
            <Link href="/create-chit">
              <Button>{t('createChit')}</Button>
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {chits.map((chit) => (
              <ChitCard key={chit.id} chit={chit} t={t} />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

function ChitCard({ chit, t }: { chit: Chit; t: any }) {
  return (
    <Link href={`/chit/${chit.id}`}>
      <Card className="hover:border-primary/50 transition-colors cursor-pointer border-2 shadow-sm">
        <CardContent className="p-0">
          <div className="flex items-stretch">
            <div className="flex-1 p-5">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-primary">{chit.name}</h3>
                <Badge variant={chit.status === 'open' ? 'default' : 'secondary'} className="text-sm">
                  {t(chit.status)}
                </Badge>
              </div>
              
              <div className="grid grid-cols-2 gap-y-2 gap-x-8 text-sm sm:text-base mt-4">
                <div className="flex flex-col">
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">{t('monthlyAmount')}</span>
                  <span className="font-semibold text-lg">₹{chit.monthlyAmount}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">{t('totalMembers')}</span>
                  <span className="font-semibold text-lg">{chit.totalMembers}</span>
                </div>
                <div className="flex flex-col col-span-2 mt-2">
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">{t('startMonth')}</span>
                  <span className="font-medium">{chit.startMonth}</span>
                </div>
              </div>
            </div>
            
            <div className="w-12 bg-muted/30 border-l border-border flex items-center justify-center">
              <ArrowRight className="h-6 w-6 text-muted-foreground" />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
