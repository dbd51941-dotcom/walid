import { Button } from "@/components/ui/button";
import { ArrowRight, Leaf } from "lucide-react";
import heroImage from "@/assets/hero-bag.jpg";

export const Hero = () => {
  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl space-y-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20">
            <Leaf className="w-4 h-4" />
            <span className="text-sm font-medium">100% Écologique</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Vos sacs,
            <br />
            <span className="text-primary">votre style</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-lg">
            Créez des sacs uniques et éco-responsables personnalisés selon vos envies. 
            Prénom, logo, dessin ou slogan - tout est possible.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button 
              size="lg" 
              className="group"
              onClick={scrollToProducts}
            >
              Personnaliser mon sac
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={scrollToProducts}
            >
              Voir la collection
            </Button>
          </div>

          <div className="flex items-center gap-8 pt-4">
            <div>
              <div className="text-3xl font-bold text-primary">10-30 dh</div>
              <div className="text-sm text-muted-foreground">Prix accessibles</div>
            </div>
            <div className="h-12 w-px bg-border" />
            <div>
              <div className="text-3xl font-bold text-primary">100%</div>
              <div className="text-sm text-muted-foreground">Matériaux recyclés</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
