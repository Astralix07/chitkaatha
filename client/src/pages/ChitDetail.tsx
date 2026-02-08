import Layout from "@/components/Layout";
import { useStore, Member } from "@/lib/store";
import { useParams } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Check, X, UserPlus, ChevronLeft, ChevronRight, History } from "lucide-react";
import { format, addMonths, parseISO } from "date-fns";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

export default function ChitDetail() {
  const { id } = useParams();
  const { t, chits, members, payments, togglePayment, addMemberToChit } = useStore();
  const chit = chits.find(c => c.id === id);
  const { toast } = useToast();
  
  const [currentDate, setCurrentDate] = useState(new Date()); 
  const [isAddMemberOpen, setIsAddMemberOpen] = useState(false);
  const [selectedMemberHistory, setSelectedMemberHistory] = useState<Member | null>(null);

  const currentMonthStr = format(currentDate, 'yyyy-MM');
  
  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => addMonths(prev, direction === 'prev' ? -1 : 1));
  };

  if (!chit) return <Layout><div>Chit not found</div></Layout>;

  const getPaymentStatus = (memberId: string) => {
    return payments.find(p => p.chitId === chit.id && p.memberId === memberId && p.month === currentMonthStr);
  };

  const totalPaid = members.filter(m => chit.memberIds.includes(m.id)).reduce((sum, member) => {
    const payment = getPaymentStatus(member.id);
    return sum + (payment?.paid ? chit.monthlyAmount : 0);
  }, 0);

  const availableMembers = members.filter(m => !chit.memberIds.includes(m.id));

  const handleAddMemberToChit = (memberId: string) => {
    addMemberToChit(chit.id, memberId);
    toast({ title: "Success", description: "Member added to chit" });
    setIsAddMemberOpen(false);
  };

  const memberHistoryPayments = selectedMemberHistory 
    ? payments.filter(p => p.chitId === chit.id && p.memberId === selectedMemberHistory.id)
    : [];

  return (
    <Layout>
      <div className="space-y-4 pb-20">
        <div className="bg-white rounded-md border p-4 shadow-sm space-y-2">
          <div className="flex justify-between items-start">
            <div className="space-y-0.5">
              <h2 className="text-xl font-bold text-primary tracking-tight">{chit.name}</h2>
              <div className="flex flex-wrap gap-x-3 text-xs text-muted-foreground font-medium">
                <span>{t('monthlyAmount')}: ₹{chit.monthlyAmount.toLocaleString()}</span>
                <span>{t('totalMembers')}: {chit.totalMembers}</span>
              </div>
            </div>
            
            <Dialog open={isAddMemberOpen} onOpenChange={setIsAddMemberOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="gap-1.5 h-8 font-semibold">
                  <UserPlus className="h-3.5 w-3.5" />
                  {t('addParticipant')}
                </Button>
              </DialogTrigger>
              <DialogContent className="p-0 overflow-hidden sm:max-w-[400px]">
                <DialogHeader className="p-4 bg-muted/30 border-b">
                  <DialogTitle className="text-base">{t('addParticipant')}</DialogTitle>
                </DialogHeader>
                <div className="p-2 max-h-64 overflow-y-auto">
                  <div className="grid gap-1">
                    {availableMembers.map(member => (
                      <Button 
                        key={member.id} 
                        variant="ghost" 
                        className="justify-between h-10 text-sm font-medium hover:bg-muted"
                        onClick={() => handleAddMemberToChit(member.id)}
                      >
                        <span>{member.name}</span>
                        <UserPlus className="h-3.5 w-3.5 text-primary" />
                      </Button>
                    ))}
                    {availableMembers.length === 0 && (
                      <div className="text-center py-4 text-xs">
                        <p className="text-muted-foreground">No new members found.</p>
                      </div>
                    )}
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="flex items-center justify-between bg-white px-2 py-1.5 rounded-md border shadow-sm">
          <Button variant="ghost" size="icon" onClick={() => navigateMonth('prev')} className="h-8 w-8">
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <div className="text-center">
            <h3 className="text-sm font-bold uppercase tracking-tight">{format(currentDate, 'MMMM yyyy')}</h3>
          </div>
          <Button variant="ghost" size="icon" onClick={() => navigateMonth('next')} className="h-8 w-8">
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>

        <div className="border rounded-md overflow-hidden bg-white shadow-sm overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30 h-10">
                <TableHead className="w-[40px] text-center font-semibold text-muted-foreground text-xs uppercase border-r">No</TableHead>
                <TableHead className="font-semibold text-muted-foreground text-xs uppercase border-r">{t('name')}</TableHead>
                <TableHead className="w-[80px] text-center font-semibold text-muted-foreground text-xs uppercase border-r">{t('paid')}</TableHead>
                <TableHead className="w-[80px] text-center font-semibold text-muted-foreground text-xs uppercase border-r">{t('date')}</TableHead>
                <TableHead className="font-semibold text-muted-foreground text-xs uppercase">{t('notes')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {chit.memberIds.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground text-sm">
                    {t('noChits')}
                  </TableCell>
                </TableRow>
              ) : (
                members.filter(m => chit.memberIds.includes(m.id)).map((member, index) => {
                  const payment = getPaymentStatus(member.id);
                  const isPaid = payment?.paid;

                  return (
                    <TableRow key={member.id} className="h-10 hover:bg-muted/5">
                      <TableCell className="text-center font-medium border-r bg-muted/5 text-xs">{index + 1}</TableCell>
                      <TableCell className="font-semibold text-sm border-r cursor-pointer hover:text-primary" onClick={() => setSelectedMemberHistory(member)}>
                        {member.name}
                      </TableCell>
                      <TableCell className="text-center p-1 border-r">
                        <button
                          className={cn(
                            "w-full h-7 rounded flex items-center justify-center border transition-all active:scale-95",
                            isPaid 
                              ? "bg-emerald-600 border-emerald-700 text-white" 
                              : "bg-white border-muted-foreground/20 text-muted-foreground"
                          )}
                          onClick={() => togglePayment(chit.id, member.id, currentMonthStr, chit.monthlyAmount)}
                        >
                          {isPaid ? <Check className="h-4 w-4 stroke-[3]" /> : <X className="h-4 w-4 stroke-[3]" />}
                        </button>
                      </TableCell>
                      <TableCell className="text-center text-muted-foreground text-xs border-r">
                        {isPaid && payment.date ? format(parseISO(payment.date), 'dd-MMM') : '—'}
                      </TableCell>
                      <TableCell className="text-muted-foreground text-xs italic truncate max-w-[100px]">
                        {payment?.notes || "—"}
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>

        <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-3 flex justify-between items-center z-20 container max-w-4xl mx-auto shadow-[0_-1px_10px_rgba(0,0,0,0.05)]">
          <div className="flex flex-col">
            <span className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest">{t('totalCollected')}</span>
            <span className="text-lg font-bold text-primary">₹{totalPaid.toLocaleString()}</span>
          </div>
          <div className="text-right">
             <span className="text-sm font-bold block">
               {members.filter(m => chit.memberIds.includes(m.id)).filter(m => getPaymentStatus(m.id)?.paid).length} / {chit.memberIds.length}
             </span>
             <span className="text-[10px] text-muted-foreground uppercase font-medium">{t('paid')}</span>
          </div>
        </div>

        {/* Member History Modal */}
        <Dialog open={!!selectedMemberHistory} onOpenChange={(open) => !open && setSelectedMemberHistory(null)}>
          <DialogContent className="max-w-md p-0 overflow-hidden border-2">
            <DialogHeader className="p-6 bg-primary text-primary-foreground">
              <DialogTitle className="text-2xl font-black flex items-center gap-3">
                <History className="h-6 w-6" />
                {selectedMemberHistory?.name}
              </DialogTitle>
              <p className="text-primary-foreground/70 font-bold">{t('historyTitle')}</p>
            </DialogHeader>
            <div className="p-0 max-h-[60vh] overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted hover:bg-muted">
                    <TableHead className="font-black border-r">{t('month')}</TableHead>
                    <TableHead className="font-black border-r text-center">{t('amount')}</TableHead>
                    <TableHead className="font-black text-center">{t('status')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {memberHistoryPayments.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={3} className="text-center py-8 text-muted-foreground font-bold">No history available</TableCell>
                    </TableRow>
                  ) : (
                    memberHistoryPayments.map(p => (
                      <TableRow key={p.id}>
                        <TableCell className="font-bold border-r">{format(parseISO(`${p.month}-01`), 'MMMM yyyy')}</TableCell>
                        <TableCell className="text-center border-r font-medium">₹{p.amount.toLocaleString()}</TableCell>
                        <TableCell className="text-center">
                          {p.paid ? (
                            <span className="text-emerald-600 font-black">{t('paid')}</span>
                          ) : (
                            <span className="text-destructive font-black">{t('notPaid')}</span>
                          )}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
            <div className="p-4 border-t-2 bg-muted/30">
              <Button className="w-full font-black h-12" variant="outline" onClick={() => setSelectedMemberHistory(null)}>
                {t('back')}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}
