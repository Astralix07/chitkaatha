import Layout from "@/components/Layout";
import { useStore } from "@/lib/store";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Members() {
  const { t, members, addMember } = useStore();
  const [newMemberName, setNewMemberName] = useState("");
  const [newMemberPhone, setNewMemberPhone] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberName) return;

    addMember({ name: newMemberName, phone: newMemberPhone });
    setNewMemberName("");
    setNewMemberPhone("");
    setIsOpen(false);
    toast({ title: "Success", description: "Member added successfully" });
  };

  return (
    <Layout>
      <div className="space-y-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold bilingual-text">
            <span>{t('viewMembers')}</span>
            <span className="bilingual-secondary text-lg">Directory</span>
          </h2>
          
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 font-bold h-11">
                <Plus className="h-5 w-5" />
                {t('addParticipant')}
              </Button>
            </DialogTrigger>
            <DialogContent className="border-2">
              <DialogHeader>
                <DialogTitle>{t('addParticipant')}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddMember} className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-lg font-bold">{t('name')}</Label>
                  <Input 
                    id="name" 
                    value={newMemberName} 
                    onChange={e => setNewMemberName(e.target.value)} 
                    placeholder="Enter name"
                    required
                    className="h-12 text-lg"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-lg font-bold">{t('phone')}</Label>
                  <Input 
                    id="phone" 
                    value={newMemberPhone} 
                    onChange={e => setNewMemberPhone(e.target.value)} 
                    placeholder="Enter phone number"
                    className="h-12 text-lg"
                  />
                </div>
                <Button type="submit" className="w-full h-14 text-xl font-bold mt-4">{t('save')}</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="border-2 rounded-lg overflow-hidden bg-white shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted h-14">
                <TableHead className="font-black text-black border-r w-[60px] text-center">No</TableHead>
                <TableHead className="font-black text-black border-r">{t('name')}</TableHead>
                <TableHead className="font-black text-black">{t('phone')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {members.map((member, index) => (
                <TableRow key={member.id} className="h-16">
                  <TableCell className="text-center font-bold border-r bg-muted/5">{index + 1}</TableCell>
                  <TableCell className="font-bold text-lg border-r">{member.name}</TableCell>
                  <TableCell className="text-muted-foreground font-medium">{member.phone || "—"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </Layout>
  );
}
