import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Trash2 } from "lucide-react";

const Cart = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="py-24 bg-gradient-to-b from-background to-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16 space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold">
                  Mon Panier
                </h1>
                <p className="text-lg text-muted-foreground">
                  Vos sacs personnalisés vous attendent
                </p>
              </div>

              <div className="space-y-8">
                <div className="text-center py-16">
                  <div className="inline-flex p-6 rounded-full bg-muted/50 mb-6">
                    <ShoppingBag className="w-12 h-12 text-muted-foreground" />
                  </div>
                  <h2 className="text-2xl font-bold mb-2">Votre panier est vide</h2>
                  <p className="text-muted-foreground mb-6">
                    Découvrez notre collection et personnalisez votre sac
                  </p>
                  <Button asChild>
                    <a href="/">Voir la collection</a>
                  </Button>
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

export default Cart;
