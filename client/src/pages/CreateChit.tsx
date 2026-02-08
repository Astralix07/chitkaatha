import Layout from "@/components/Layout";
import { useStore } from "@/lib/store";
import { useForm } from "react-hook-form";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

interface CreateChitForm {
  name: string;
  monthlyAmount: number;
  totalMembers: number;
  startMonth: string;
}

export default function CreateChit() {
  const { t, addChit } = useStore();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const { register, handleSubmit, formState: { errors } } = useForm<CreateChitForm>({
    defaultValues: {
      startMonth: new Date().toISOString().slice(0, 7) // Current YYYY-MM
    }
  });

  const onSubmit = (data: CreateChitForm) => {
    addChit({
      name: data.name,
      monthlyAmount: Number(data.monthlyAmount),
      totalMembers: Number(data.totalMembers),
      startMonth: data.startMonth
    });
    
    toast({
      title: "Success",
      description: "Chit created successfully",
    });
    
    setLocation('/view-chits');
  };

  return (
    <Layout>
      <Card className="border shadow-none max-w-lg mx-auto">
        <CardHeader className="bg-muted/30 pb-3">
          <CardTitle className="text-lg bilingual-text">
            <span>{t('createChit')}</span>
            <span className="bilingual-secondary">New Chit</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1">
              <Label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                {t('chitName')}
              </Label>
              <Input 
                id="name" 
                {...register("name", { required: true })} 
                className="h-9 text-sm" 
                placeholder="Ex: Lakshmi Chit"
              />
              {errors.name && <span className="text-destructive text-[10px] font-bold">Required</span>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label htmlFor="monthlyAmount" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  {t('monthlyAmount')} (₹)
                </Label>
                <Input 
                  id="monthlyAmount" 
                  type="number"
                  {...register("monthlyAmount", { required: true, min: 1 })} 
                  className="h-9 text-sm" 
                  placeholder="2000"
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="totalMembers" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  {t('totalMembers')}
                </Label>
                <Input 
                  id="totalMembers" 
                  type="number"
                  {...register("totalMembers", { required: true, min: 1 })} 
                  className="h-9 text-sm" 
                  placeholder="20"
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor="startMonth" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                {t('startMonth')}
              </Label>
              <Input 
                id="startMonth" 
                type="month"
                {...register("startMonth", { required: true })} 
                className="h-9 text-sm" 
              />
            </div>

            <div className="pt-2 flex gap-3">
              <Button type="button" variant="ghost" className="flex-1 h-10 text-sm font-bold" onClick={() => setLocation('/')}>
                {t('cancel')}
              </Button>
              <Button type="submit" className="flex-1 h-10 text-sm font-bold">
                {t('save')}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </Layout>
  );
}
