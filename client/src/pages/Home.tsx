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
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold bilingual-text">
            <span>{t('dashboard')}</span>
            <span className="bilingual-secondary">{t('dashboard') === 'ముఖపుట' ? '' : 'Dashboard'}</span>
          </h2>
          <Link href="/create-chit">
            <Button className="gap-2 font-medium h-9 text-sm">
              <PlusCircle className="h-4 w-4" />
              {t('createChit')}
            </Button>
          </Link>
        </div>

        {chits.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 border rounded-md bg-white space-y-3">
            <p className="text-muted-foreground text-sm">{t('noChits')}</p>
            <Link href="/create-chit">
              <Button size="sm">
                {t('addFirstChit')}
              </Button>
            </Link>
          </div>
        ) : (
          <div className="border rounded-md overflow-hidden bg-white shadow-sm">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30 hover:bg-muted/30 h-10">
                  <TableHead className="w-[40px] text-center font-semibold text-muted-foreground text-xs uppercase border-r">No</TableHead>
                  <TableHead className="font-semibold text-muted-foreground text-xs uppercase border-r">{t('chitName')}</TableHead>
                  <TableHead className="font-semibold text-muted-foreground text-xs uppercase border-r text-center">{t('monthlyAmount')}</TableHead>
                  <TableHead className="font-semibold text-muted-foreground text-xs uppercase border-r text-center">{t('totalMembers')}</TableHead>
                  <TableHead className="hidden md:table-cell font-semibold text-muted-foreground text-xs uppercase border-r text-center">{t('startMonth')}</TableHead>
                  <TableHead className="font-semibold text-muted-foreground text-xs uppercase text-center">{t('action')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {chits.map((chit, index) => (
                  <TableRow key={chit.id} className="h-12 hover:bg-muted/5">
                    <TableCell className="text-center font-medium border-r bg-muted/5 text-xs">{index + 1}</TableCell>
                    <TableCell className="font-semibold border-r">{chit.name}</TableCell>
                    <TableCell className="text-center font-medium border-r">₹{chit.monthlyAmount.toLocaleString()}</TableCell>
                    <TableCell className="text-center border-r">{chit.totalMembers}</TableCell>
                    <TableCell className="hidden md:table-cell text-center border-r text-xs">{chit.startMonth}</TableCell>
                    <TableCell className="text-center">
                      <Link href={`/chit/${chit.id}`}>
                        <Button variant="outline" size="sm" className="h-7 px-3 text-xs font-medium">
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
