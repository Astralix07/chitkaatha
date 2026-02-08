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
      <Card className="border-2 border-muted shadow-none">
        <CardHeader className="bg-muted/30 pb-4">
          <CardTitle className="text-xl bilingual-text">
            <span>{t('createChit')}</span>
            <span className="text-base font-normal text-muted-foreground">New Chit</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-lg font-medium">
                {t('chitName')} <span className="text-muted-foreground text-sm font-normal">/ Name</span>
              </Label>
              <Input 
                id="name" 
                {...register("name", { required: true })} 
                className="h-12 text-lg" 
                placeholder="Ex: Lakshmi Chit"
              />
              {errors.name && <span className="text-destructive text-sm">Required</span>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="monthlyAmount" className="text-lg font-medium">
                {t('monthlyAmount')} <span className="text-muted-foreground text-sm font-normal">/ ₹</span>
              </Label>
              <Input 
                id="monthlyAmount" 
                type="number"
                {...register("monthlyAmount", { required: true, min: 1 })} 
                className="h-12 text-lg" 
                placeholder="2000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="totalMembers" className="text-lg font-medium">
                {t('totalMembers')} <span className="text-muted-foreground text-sm font-normal">/ Count</span>
              </Label>
              <Input 
                id="totalMembers" 
                type="number"
                {...register("totalMembers", { required: true, min: 1 })} 
                className="h-12 text-lg" 
                placeholder="20"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="startMonth" className="text-lg font-medium">
                {t('startMonth')} <span className="text-muted-foreground text-sm font-normal">/ Month</span>
              </Label>
              <Input 
                id="startMonth" 
                type="month"
                {...register("startMonth", { required: true })} 
                className="h-12 text-lg" 
              />
            </div>

            <div className="pt-4 flex gap-4">
              <Button type="button" variant="outline" className="flex-1 h-12 text-lg" onClick={() => setLocation('/')}>
                {t('cancel')}
              </Button>
              <Button type="submit" className="flex-1 h-12 text-lg font-bold">
                {t('save')}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </Layout>
  );
}
