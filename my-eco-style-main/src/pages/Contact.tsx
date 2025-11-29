import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="py-24 bg-gradient-to-b from-background to-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16 space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold">
                  Contactez-nous
                </h1>
                <p className="text-lg text-muted-foreground">
                  Une question sur nos sacs personnalisables ? N'hésitez pas à nous contacter
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-bold mb-6">Envoyez-nous un message</h2>
                    <form className="space-y-4">
                      <div>
                        <Input placeholder="Votre nom" />
                      </div>
                      <div>
                        <Input type="email" placeholder="Votre email" />
                      </div>
                      <div>
                        <Input placeholder="Sujet" />
                      </div>
                      <div>
                        <Textarea 
                          placeholder="Votre message" 
                          className="min-h-[150px]"
                        />
                      </div>
                      <Button className="w-full">
                        Envoyer le message
                      </Button>
                    </form>
                  </div>
                </div>

                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-bold mb-6">Nos coordonnées</h2>
                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-lg bg-primary/10 text-primary">
                          <Mail className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-semibold">Email</div>
                          <div className="text-muted-foreground">contact@ecobags.ma</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-lg bg-primary/10 text-primary">
                          <Phone className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-semibold">Téléphone</div>
                          <div className="text-muted-foreground">+212 6XX XXX XXX</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-lg bg-primary/10 text-primary">
                          <MapPin className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-semibold">Adresse</div>
                          <div className="text-muted-foreground">
                            Casablanca, Maroc
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold mb-4">Suivez-nous</h3>
                    <div className="flex gap-4">
                      <a 
                        href="https://instagram.com" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-3 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                      >
                        <Instagram className="w-6 h-6" />
                      </a>
                      <a 
                        href="https://twitter.com" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-3 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                      >
                        <Twitter className="w-6 h-6" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
