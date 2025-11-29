import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import backpackImg from "@/assets/backpack.jpg";
import toteBagImg from "@/assets/tote-bag.jpg";
import pouchImg from "@/assets/pouch.jpg";

const Catalogue = () => {
  const products = [
    {
      name: "Sac à dos",
      price: "30 dh",
      image: backpackImg,
      description: "Sac à dos spacieux et confortable, parfait pour le quotidien",
    },
    {
      name: "Tote Bag",
      price: "15 dh",
      image: toteBagImg,
      description: "Sac léger et pratique pour vos courses et sorties",
    },
    {
      name: "Pochette",
      price: "10 dh",
      image: pouchImg,
      description: "Petite pochette élégante pour vos essentiels",
    },
  ];

  const handleCustomize = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="py-24 bg-gradient-to-b from-background to-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Notre Catalogue
              </h1>
              <p className="text-lg text-muted-foreground">
                Découvrez notre collection de sacs écologiques personnalisables
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {products.map((product, index) => (
                <ProductCard
                  key={index}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  description={product.description}
                  onCustomize={handleCustomize}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Catalogue;
