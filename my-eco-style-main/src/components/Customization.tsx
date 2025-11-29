import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Type, Image, Palette, MessageSquare, Upload } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export const Customization = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    firstName: "",
    logo: "",
    drawing: "",
    slogan: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Personnalisation enregistrée !",
      description: "Nous allons créer votre sac unique. Vous serez contacté sous 24h.",
    });
  };

  const customizationOptions = [
    {
      icon: Type,
      title: "Prénom",
      description: "Ajoutez votre prénom ou un nom personnalisé",
      field: "firstName",
      placeholder: "Ex: Marie",
    },
    {
      icon: Image,
      title: "Logo",
      description: "Uploadez votre logo ou design personnalisé",
      field: "logo",
      type: "file",
    },
    {
      icon: Palette,
      title: "Dessin",
      description: "Décrivez le dessin que vous souhaitez",
      field: "drawing",
      placeholder: "Ex: Un arbre minimaliste",
    },
    {
      icon: MessageSquare,
      title: "Slogan",
      description: "Ajoutez votre message ou citation préférée",
      field: "slogan",
      placeholder: "Ex: Agir pour demain",
    },
  ];

  return (
    <section id="customization" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Personnalisez Votre Sac
          </h2>
          <p className="text-lg text-muted-foreground">
            Exprimez votre créativité et créez un sac qui vous ressemble
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {customizationOptions.map((option) => {
              const Icon = option.icon;
              return (
                <Card key={option.field} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        <Icon className="w-5 h-5" />
                      </div>
                      {option.title}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">{option.description}</p>
                  </CardHeader>
                  <CardContent>
                    {option.type === "file" ? (
                      <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                        <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">
                          Cliquez pour uploader votre fichier
                        </p>
                        <Input
                          type="file"
                          className="hidden"
                          accept="image/*"
                          onChange={(e) =>
                            setFormData({ ...formData, [option.field]: e.target.value })
                          }
                        />
                      </div>
                    ) : option.field === "drawing" || option.field === "slogan" ? (
                      <Textarea
                        placeholder={option.placeholder}
                        value={formData[option.field as keyof typeof formData]}
                        onChange={(e) =>
                          setFormData({ ...formData, [option.field]: e.target.value })
                        }
                        className="resize-none"
                        rows={3}
                      />
                    ) : (
                      <Input
                        placeholder={option.placeholder}
                        value={formData[option.field as keyof typeof formData]}
                        onChange={(e) =>
                          setFormData({ ...formData, [option.field]: e.target.value })
                        }
                      />
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">Prêt à créer votre sac unique ?</h3>
                  <p className="text-muted-foreground">
                    Validez votre personnalisation et recevez votre devis sous 24h
                  </p>
                </div>
                <Button type="submit" size="lg" className="whitespace-nowrap">
                  Obtenir mon devis
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      </div>
    </section>
  );
};
