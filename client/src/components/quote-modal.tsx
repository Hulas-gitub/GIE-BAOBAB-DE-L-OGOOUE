import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { subsidiaries } from "@/lib/data";
import { useState, useEffect } from "react";
import { toast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

// Base Schema
const formSchema = z.object({
  firstName: z.string().min(2, "Prénom requis"),
  lastName: z.string().min(2, "Nom requis"),
  email: z.string().email("Email invalide"),
  phone: z.string().min(8, "Téléphone requis"),
  type: z.enum(["particulier", "entreprise"]),
  filiale: z.string(),
  // Dynamic fields will be loose for now to simplify validaton in this prototype
  details: z.string().optional(),
  budget: z.string().optional(),
  date: z.string().optional(),
});

interface QuoteModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultFiliale?: string;
}

export default function QuoteModal({ open, onOpenChange, defaultFiliale }: QuoteModalProps) {
  const [selectedFiliale, setSelectedFiliale] = useState(defaultFiliale || "");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      type: "particulier",
      filiale: defaultFiliale || "",
    },
  });

  // Update form value when prop changes
  useEffect(() => {
    if (defaultFiliale) {
      setSelectedFiliale(defaultFiliale);
      form.setValue("filiale", defaultFiliale);
    }
  }, [defaultFiliale, form]);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    console.log("Form values:", values);
    toast({
      title: "Demande envoyée !",
      description: `Votre demande de devis pour ${values.filiale} a bien été reçue. Référence: DEV-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000)}`,
    });
    
    setIsSubmitting(false);
    onOpenChange(false);
    form.reset();
  };

  const currentFiliale = subsidiaries.find(s => s.name === selectedFiliale) || subsidiaries.find(s => s.id === selectedFiliale);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-heading font-bold flex items-center gap-2">
            Demander un Devis
            {currentFiliale && (
              <span className="text-sm font-normal px-2 py-1 rounded bg-muted text-muted-foreground">
                {currentFiliale.name}
              </span>
            )}
          </DialogTitle>
          <DialogDescription>
            Remplissez ce formulaire pour recevoir une estimation gratuite sous 24h.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-4">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem className="space-y-3 col-span-full">
                    <FormLabel>Vous êtes ?</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1 sm:flex-row sm:space-x-4 sm:space-y-0"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="particulier" />
                          </FormControl>
                          <FormLabel className="font-normal">
                            Un Particulier
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="entreprise" />
                          </FormControl>
                          <FormLabel className="font-normal">
                            Une Entreprise
                          </FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Prénom</FormLabel>
                    <FormControl>
                      <Input placeholder="Jean" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nom</FormLabel>
                    <FormControl>
                      <Input placeholder="Dupont" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="jean.dupont@email.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Téléphone</FormLabel>
                    <FormControl>
                      <Input placeholder="+241 ..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="filiale"
                render={({ field }) => (
                  <FormItem className="col-span-full">
                    <FormLabel>Service concerné</FormLabel>
                    <Select 
                      onValueChange={(val) => {
                        field.onChange(val);
                        setSelectedFiliale(val);
                      }} 
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez une filiale" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {subsidiaries.map(sub => (
                          <SelectItem key={sub.id} value={sub.name}>
                            {sub.name} - {sub.shortName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Dynamic Fields based on selection */}
            {selectedFiliale && (
              <div className="bg-muted/50 p-4 rounded-lg space-y-4 animate-in fade-in slide-in-from-top-2">
                <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">
                  Détails du projet - {currentFiliale?.shortName}
                </h4>

                {/* These are generic fields that adapt contextually in a real app, 
                    simplifying here for prototype speed while keeping the UI logic */}
                
                <FormField
                  control={form.control}
                  name="details"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Service souhaité</FormLabel>
                      <Select 
                        onValueChange={field.onChange} 
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Choisir un service" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {currentFiliale?.services.map((service, idx) => (
                            <SelectItem key={idx} value={service}>
                              {service}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="budget"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description complémentaire (facultatif)</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Dites-nous en plus sur vos besoins spécifiques..." 
                          className="min-h-[80px]"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        {selectedFiliale.includes("AVA") ? "Date de l'événement" : 
                         selectedFiliale.includes("CA") ? "Date de début" : "Date souhaitée"}
                      </FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}

            <Button type="submit" className="w-full text-lg py-6 font-bold bg-primary hover:bg-primary/90" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Envoyer ma demande
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
