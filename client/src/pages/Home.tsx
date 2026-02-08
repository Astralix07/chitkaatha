import Layout from "@/components/Layout";
import { useStore } from "@/lib/store";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { PlusCircle, List, Users } from "lucide-react";

export default function Home() {
  const { t } = useStore();

  return (
    <Layout>
      <div className="flex flex-col gap-6 py-6">
        <div className="text-center mb-4">
          <h2 className="text-2xl font-bold mb-2 bilingual-text justify-center">
            <span>{t('dashboard')}</span>
            <span className="bilingual-secondary text-lg font-normal">{t('dashboard') === 'ముఖపుట' ? '' : 'ముఖపుట'}</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-1 max-w-md mx-auto w-full">
          <Link href="/create-chit">
            <Button className="w-full h-24 text-xl flex flex-col gap-2 shadow-sm border-2 border-primary/10 hover:border-primary/30 transition-all bg-white text-foreground hover:bg-muted" variant="outline">
              <PlusCircle className="h-8 w-8 text-primary" />
              <div className="bilingual-text items-center">
                <span>{t('createChit')}</span>
                <span className="text-sm text-muted-foreground font-normal">Create Chit</span>
              </div>
            </Button>
          </Link>

          <Link href="/view-chits">
            <Button className="w-full h-24 text-xl flex flex-col gap-2 shadow-sm border-2 border-primary/10 hover:border-primary/30 transition-all bg-white text-foreground hover:bg-muted" variant="outline">
              <List className="h-8 w-8 text-blue-600" />
              <div className="bilingual-text items-center">
                <span>{t('viewChits')}</span>
                <span className="text-sm text-muted-foreground font-normal">View Chits</span>
              </div>
            </Button>
          </Link>

          <Link href="/members">
            <Button className="w-full h-24 text-xl flex flex-col gap-2 shadow-sm border-2 border-primary/10 hover:border-primary/30 transition-all bg-white text-foreground hover:bg-muted" variant="outline">
              <Users className="h-8 w-8 text-green-600" />
              <div className="bilingual-text items-center">
                <span>{t('viewMembers')}</span>
                <span className="text-sm text-muted-foreground font-normal">View Members</span>
              </div>
            </Button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
