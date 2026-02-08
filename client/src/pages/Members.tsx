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
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                {t('addMember')}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t('addMember')}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddMember} className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input 
                    id="name" 
                    value={newMemberName} 
                    onChange={e => setNewMemberName(e.target.value)} 
                    placeholder="Enter name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone (Optional)</Label>
                  <Input 
                    id="phone" 
                    value={newMemberPhone} 
                    onChange={e => setNewMemberPhone(e.target.value)} 
                    placeholder="Enter phone number"
                  />
                </div>
                <Button type="submit" className="w-full">Save Member</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="border rounded-md overflow-hidden bg-white shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted">
                <TableHead className="font-bold text-black border-r w-[50px] text-center">No.</TableHead>
                <TableHead className="font-bold text-black border-r">{t('member')}</TableHead>
                <TableHead className="font-bold text-black">{t('phone')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {members.map((member, index) => (
                <TableRow key={member.id}>
                  <TableCell className="text-center font-medium border-r bg-muted/5">{index + 1}</TableCell>
                  <TableCell className="font-medium text-lg border-r">{member.name}</TableCell>
                  <TableCell className="text-muted-foreground">{member.phone || "—"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </Layout>
  );
}
