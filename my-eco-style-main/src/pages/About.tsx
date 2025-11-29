import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Leaf, Recycle, Heart, Sparkles } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="py-24 bg-gradient-to-b from-background to-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16 space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold">
                  Notre Histoire
                </h1>
                <p className="text-lg text-muted-foreground">
                  Découvrez la passion derrière EcoBags
                </p>
              </div>

              <div className="space-y-12">
                <div className="prose prose-lg max-w-none">
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    EcoBags est née d'une passion pour l'environnement et le design personnalisé. 
                    Nous croyons que chaque sac raconte une histoire unique, celle de son propriétaire.
                  </p>
                  
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    En 2025, nous avons décidé de créer une boutique qui combine style, durabilité 
                    et personnalisation. Chaque sac est fabriqué à partir de matériaux 100% recyclés 
                    et peut être personnalisé selon vos envies : prénom, logo, dessin ou slogan.
                  </p>

                  <p className="text-lg leading-relaxed text-muted-foreground">
                    Notre mission est simple : offrir des sacs écologiques accessibles à tous, 
                    tout en réduisant notre impact sur la planète. Chaque achat contribue à un 
                    monde plus vert et plus créatif.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 pt-8">
                  <div className="p-6 rounded-lg bg-muted/50 border border-border">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary w-fit mb-4">
                      <Leaf className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">100% Écologique</h3>
                    <p className="text-muted-foreground">
                      Tous nos sacs sont fabriqués à partir de matériaux recyclés et durables
                    </p>
                  </div>

                  <div className="p-6 rounded-lg bg-muted/50 border border-border">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary w-fit mb-4">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Personnalisation Unique</h3>
                    <p className="text-muted-foreground">
                      Créez un sac qui vous ressemble avec nos options de personnalisation
                    </p>
                  </div>

                  <div className="p-6 rounded-lg bg-muted/50 border border-border">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary w-fit mb-4">
                      <Heart className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Fait avec Passion</h3>
                    <p className="text-muted-foreground">
                      Chaque sac est créé avec soin et attention aux détails
                    </p>
                  </div>

                  <div className="p-6 rounded-lg bg-muted/50 border border-border">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary w-fit mb-4">
                      <Recycle className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Impact Positif</h3>
                    <p className="text-muted-foreground">
                      Contribuez à réduire les déchets plastiques tout en ayant du style
                    </p>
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

export default About;
