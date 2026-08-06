import ProductCard from "./ProductCard";
import { products } from "../data/product";
import { ArrowRight } from "lucide-react";

const ProductGrid = () => {
  const handleAddToCart = (id: number) => {
    console.log("Added Product:", id);
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <h2 className="text-4xl font-semibold text-zinc-900">
            Popular Products
          </h2>

          <p className="text-gray-500 mt-2">
            Top-rated products this season
          </p>
        </div>

        <button className="flex items-center gap-2 text-orange-500 font-medium hover:text-orange-600 transition">
          View All
          <ArrowRight size={18} />
        </button>
      </div>

      {/* Product Grid */}
      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            {...product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;