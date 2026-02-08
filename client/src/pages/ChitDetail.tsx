import Layout from "@/components/Layout";
import { useStore } from "@/lib/store";
import { useParams } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Check, X, UserPlus, ChevronLeft, ChevronRight } from "lucide-react";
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
  
  // State for current month view
  const [currentDate, setCurrentDate] = useState(new Date()); 
  const [isAddMemberOpen, setIsAddMemberOpen] = useState(false);

  const currentMonthStr = format(currentDate, 'yyyy-MM');
  
  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => addMonths(prev, direction === 'prev' ? -1 : 1));
  };

  if (!chit) return <Layout><div>Chit not found</div></Layout>;

  // Filter payments for this chit and month
  const getPaymentStatus = (memberId: string) => {
    return payments.find(p => p.chitId === chit.id && p.memberId === memberId && p.month === currentMonthStr);
  };

  // Calculate totals
  const totalPaid = members.filter(m => chit.memberIds.includes(m.id)).reduce((sum, member) => {
    const payment = getPaymentStatus(member.id);
    return sum + (payment?.paid ? chit.monthlyAmount : 0);
  }, 0);

  // Available members to add
  const availableMembers = members.filter(m => !chit.memberIds.includes(m.id));

  const handleAddMemberToChit = (memberId: string) => {
    addMemberToChit(chit.id, memberId);
    toast({
      title: "Success",
      description: "Member added to chit",
    });
    setIsAddMemberOpen(false);
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header Section */}
        <div className="bg-white rounded-lg border p-4 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold text-primary">{chit.name}</h2>
              <p className="text-muted-foreground">
                ₹{chit.monthlyAmount} / {t('month')} • {chit.memberIds.length} {t('member')}s
              </p>
            </div>
            
            <Dialog open={isAddMemberOpen} onOpenChange={setIsAddMemberOpen}>
              <DialogTrigger asChild>
                <Button size="sm" variant="outline" className="gap-2">
                  <UserPlus className="h-4 w-4" />
                  <span className="hidden sm:inline">{t('addMember')}</span>
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{t('addMember')}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <p className="text-sm text-muted-foreground">Select members to add to this chit group.</p>
                  <div className="grid gap-2 max-h-60 overflow-y-auto">
                    {availableMembers.map(member => (
                      <Button 
                        key={member.id} 
                        variant="secondary" 
                        className="justify-between group"
                        onClick={() => handleAddMemberToChit(member.id)}
                      >
                        <span>{member.name}</span>
                        <PlusIcon className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Button>
                    ))}
                    {availableMembers.length === 0 && <p className="text-center text-sm py-4 text-muted-foreground">No new members available. Create more members first.</p>}
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Month Navigation */}
        <div className="flex items-center justify-between bg-muted/50 p-2 rounded-lg border">
          <Button variant="ghost" size="icon" onClick={() => navigateMonth('prev')}>
            <ChevronLeft className="h-6 w-6" />
          </Button>
          <div className="text-center">
            <h3 className="text-lg font-bold">{format(currentDate, 'MMMM yyyy')}</h3>
            <p className="text-xs text-muted-foreground uppercase tracking-widest">{t('month')}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={() => navigateMonth('next')}>
            <ChevronRight className="h-6 w-6" />
          </Button>
        </div>

        {/* The Matrix Table */}
        <div className="border rounded-md overflow-hidden bg-white shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted hover:bg-muted">
                <TableHead className="w-[50px] text-center font-bold text-black border-r">No.</TableHead>
                <TableHead className="font-bold text-black border-r">{t('member')}</TableHead>
                <TableHead className="w-[100px] text-center font-bold text-black border-r">{t('status')}</TableHead>
                <TableHead className="hidden sm:table-cell text-center font-bold text-black">{t('date')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {chit.memberIds.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                    No members in this chit yet.
                  </TableCell>
                </TableRow>
              ) : (
                members.filter(m => chit.memberIds.includes(m.id)).map((member, index) => {
                  const payment = getPaymentStatus(member.id);
                  const isPaid = payment?.paid;

                  return (
                    <TableRow key={member.id} className="hover:bg-muted/10">
                      <TableCell className="text-center font-medium border-r bg-muted/5">
                        {index + 1}
                      </TableCell>
                      <TableCell className="font-medium text-lg border-r">
                        {member.name}
                      </TableCell>
                      <TableCell className="text-center p-2 border-r">
                        <Button
                          variant={isPaid ? "default" : "outline"}
                          size="sm"
                          className={cn(
                            "w-full font-bold transition-all",
                            isPaid 
                              ? "bg-emerald-600 hover:bg-emerald-700 text-white" 
                              : "text-muted-foreground hover:text-foreground"
                          )}
                          onClick={() => togglePayment(chit.id, member.id, currentMonthStr, chit.monthlyAmount)}
                        >
                          {isPaid ? <Check className="h-5 w-5" /> : <X className="h-5 w-5" />}
                          <span className="sr-only">{isPaid ? 'Paid' : 'Unpaid'}</span>
                        </Button>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell text-center text-muted-foreground">
                        {isPaid && payment.date ? format(parseISO(payment.date), 'dd-MMM') : '—'}
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>

        {/* Totals Footer */}
        <div className="bg-primary text-primary-foreground p-4 rounded-lg flex justify-between items-center shadow-lg">
          <div className="flex flex-col">
            <span className="text-primary-foreground/80 text-xs font-medium uppercase tracking-wider">{t('totalCollected')}</span>
            <span className="text-2xl font-bold">₹{totalPaid.toLocaleString()}</span>
          </div>
          <div className="text-right">
             <span className="block text-xs opacity-70">
               {members.filter(m => chit.memberIds.includes(m.id)).filter(m => getPaymentStatus(m.id)?.paid).length} / {chit.memberIds.length} Paid
             </span>
          </div>
        </div>
      </div>
    </Layout>
  );
}

function PlusIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}
