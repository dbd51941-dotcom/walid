import { ProductCard } from "./ProductCard";
import { useState } from "react";
import toteBag from "@/assets/tote-bag.jpg";
import backpack from "@/assets/backpack.jpg";
import pouch from "@/assets/pouch.jpg";

export const Products = () => {
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  const products = [
    {
      id: "tote",
      name: "Tote Bag Classic",
      price: "15 dh",
      image: toteBag,
      description: "Sac en toile de coton bio, idéal pour le quotidien",
    },
    {
      id: "backpack",
      name: "Sac à Dos Urban",
      price: "30 dh",
      image: backpack,
      description: "Sac à dos résistant en matériaux recyclés",
    },
    {
      id: "pouch",
      name: "Pochette Mini",
      price: "10 dh",
      image: pouch,
      description: "Petite pochette parfaite pour l'essentiel",
    },
  ];

  const handleCustomize = (productId: string) => {
    setSelectedProduct(productId);
    document.getElementById("customization")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="products" className="py-24 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Notre Collection
          </h2>
          <p className="text-lg text-muted-foreground">
            Découvrez nos sacs écologiques prêts à être personnalisés selon vos envies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onCustomize={() => handleCustomize(product.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
