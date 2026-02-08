import Layout from "@/components/Layout";
import { useStore } from "@/lib/store";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle } from "lucide-react";

export default function Home() {
  const { t, chits } = useStore();

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold bilingual-text">
            <span>{t('dashboard')}</span>
            <span className="bilingual-secondary text-lg">{t('dashboard') === 'ముఖపుట' ? '' : 'ముఖపుట'}</span>
          </h2>
          <Link href="/create-chit">
            <Button className="gap-2 font-bold h-11">
              <PlusCircle className="h-5 w-5" />
              {t('createChit')}
            </Button>
          </Link>
        </div>

        {chits.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed rounded-lg bg-muted/10 space-y-4">
            <p className="text-muted-foreground text-lg font-medium">{t('noChits')}</p>
            <Link href="/create-chit">
              <Button size="lg" className="h-14 px-8 text-xl">
                {t('addFirstChit')}
              </Button>
            </Link>
          </div>
        ) : (
          <div className="border rounded-lg overflow-hidden bg-white shadow-sm">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted hover:bg-muted h-14">
                  <TableHead className="w-[50px] text-center font-bold text-black border-r">No</TableHead>
                  <TableHead className="font-bold text-black border-r">{t('chitName')}</TableHead>
                  <TableHead className="font-bold text-black border-r text-center">{t('monthlyAmount')}</TableHead>
                  <TableHead className="font-bold text-black border-r text-center">{t('totalMembers')}</TableHead>
                  <TableHead className="hidden md:table-cell font-bold text-black border-r text-center">{t('startMonth')}</TableHead>
                  <TableHead className="font-bold text-black text-center">{t('action')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {chits.map((chit, index) => (
                  <TableRow key={chit.id} className="h-16 hover:bg-muted/5">
                    <TableCell className="text-center font-medium border-r bg-muted/5">{index + 1}</TableCell>
                    <TableCell className="font-bold text-lg border-r">{chit.name}</TableCell>
                    <TableCell className="text-center font-semibold border-r">₹{chit.monthlyAmount.toLocaleString()}</TableCell>
                    <TableCell className="text-center font-medium border-r">{chit.totalMembers}</TableCell>
                    <TableCell className="hidden md:table-cell text-center border-r">{chit.startMonth}</TableCell>
                    <TableCell className="text-center">
                      <Link href={`/chit/${chit.id}`}>
                        <Button variant="outline" size="sm" className="font-bold border-2 border-primary/20 hover:border-primary">
                          {t('open')}
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </Layout>
  );
}
