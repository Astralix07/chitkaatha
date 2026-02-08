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
      <div className="space-y-6 pb-20">
        <div className="bg-white rounded-lg border-2 p-5 shadow-sm space-y-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <h2 className="text-3xl font-black text-primary tracking-tight">{chit.name}</h2>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground font-medium">
                <span>{t('monthlyAmount')}: ₹{chit.monthlyAmount.toLocaleString()}</span>
                <span>{t('totalMembers')}: {chit.totalMembers}</span>
              </div>
            </div>
            
            <Dialog open={isAddMemberOpen} onOpenChange={setIsAddMemberOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="gap-2 border-2 h-11 font-bold">
                  <UserPlus className="h-5 w-5" />
                  {t('addParticipant')}
                </Button>
              </DialogTrigger>
              <DialogContent className="p-0 overflow-hidden border-2">
                <DialogHeader className="p-6 bg-muted/30 border-b">
                  <DialogTitle className="text-xl">{t('addParticipant')}</DialogTitle>
                </DialogHeader>
                <div className="p-4 max-h-80 overflow-y-auto">
                  <div className="grid gap-2">
                    {availableMembers.map(member => (
                      <Button 
                        key={member.id} 
                        variant="outline" 
                        className="justify-between h-14 text-lg font-bold border-2 hover:bg-muted"
                        onClick={() => handleAddMemberToChit(member.id)}
                      >
                        <span>{member.name}</span>
                        <UserPlus className="h-5 w-5 text-primary" />
                      </Button>
                    ))}
                    {availableMembers.length === 0 && (
                      <div className="text-center py-6">
                        <p className="text-muted-foreground mb-4">No new members found.</p>
                        <Button variant="link" className="font-bold">Create members in directory</Button>
                      </div>
                    )}
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="flex items-center justify-between bg-white p-3 rounded-lg border-2 shadow-sm">
          <Button variant="ghost" size="icon" onClick={() => navigateMonth('prev')} className="h-12 w-12">
            <ChevronLeft className="h-8 w-8" />
          </Button>
          <div className="text-center">
            <h3 className="text-xl font-black">{format(currentDate, 'MMMM yyyy')}</h3>
            <p className="text-xs text-muted-foreground uppercase font-black tracking-widest">{t('month')}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={() => navigateMonth('next')} className="h-12 w-12">
            <ChevronRight className="h-8 w-8" />
          </Button>
        </div>

        <div className="border-2 rounded-lg overflow-hidden bg-white shadow-sm overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted hover:bg-muted h-14">
                <TableHead className="w-[60px] text-center font-black text-black border-r">No</TableHead>
                <TableHead className="font-black text-black border-r">{t('name')}</TableHead>
                <TableHead className="w-[120px] text-center font-black text-black border-r">{t('paid')}</TableHead>
                <TableHead className="w-[100px] text-center font-black text-black border-r">{t('date')}</TableHead>
                <TableHead className="w-[150px] font-black text-black">{t('notes')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {chit.memberIds.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12 text-muted-foreground font-bold italic">
                    {t('noChits')}
                  </TableCell>
                </TableRow>
              ) : (
                members.filter(m => chit.memberIds.includes(m.id)).map((member, index) => {
                  const payment = getPaymentStatus(member.id);
                  const isPaid = payment?.paid;

                  return (
                    <TableRow key={member.id} className="h-16 hover:bg-muted/5">
                      <TableCell className="text-center font-bold border-r bg-muted/5">{index + 1}</TableCell>
                      <TableCell className="font-bold text-lg border-r cursor-pointer hover:text-primary transition-colors" onClick={() => setSelectedMemberHistory(member)}>
                        {member.name}
                      </TableCell>
                      <TableCell className="text-center p-2 border-r">
                        <button
                          className={cn(
                            "w-full h-12 rounded-md flex items-center justify-center border-2 transition-all active:scale-95",
                            isPaid 
                              ? "bg-emerald-600 border-emerald-700 text-white shadow-sm" 
                              : "bg-white border-muted-foreground/30 text-muted-foreground hover:border-muted-foreground"
                          )}
                          onClick={() => togglePayment(chit.id, member.id, currentMonthStr, chit.monthlyAmount)}
                        >
                          {isPaid ? <Check className="h-7 w-7 stroke-[3]" /> : <X className="h-7 w-7 stroke-[3]" />}
                        </button>
                      </TableCell>
                      <TableCell className="text-center text-muted-foreground font-bold border-r">
                        {isPaid && payment.date ? format(parseISO(payment.date), 'dd-MMM') : '—'}
                      </TableCell>
                      <TableCell className="text-muted-foreground font-medium italic">
                        {payment?.notes || "—"}
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>

        <div className="fixed bottom-0 left-0 right-0 bg-primary text-primary-foreground p-5 border-t-2 border-primary-foreground/20 flex justify-between items-center z-20 container max-w-4xl mx-auto rounded-t-xl shadow-[0_-4px_20px_rgba(0,0,0,0.15)]">
          <div className="space-y-0.5">
            <span className="text-primary-foreground/70 text-xs font-black uppercase tracking-widest">{t('totalCollected')}</span>
            <span className="text-3xl font-black block">₹{totalPaid.toLocaleString()}</span>
          </div>
          <div className="text-right font-black">
             <span className="text-xl opacity-90">
               {members.filter(m => chit.memberIds.includes(m.id)).filter(m => getPaymentStatus(m.id)?.paid).length} / {chit.memberIds.length}
             </span>
             <span className="block text-xs opacity-60 uppercase">{t('paid')}</span>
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
