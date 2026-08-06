import { Plus, Star } from "lucide-react";

interface ProductCardProps {
  id: number;
  name: string;
  image: string;
  price: number;
  oldPrice: number;
  unit: string;
  rating: number;
  reviews: number;
  discount: number;
  onAddToCart?: (id: number) => void;
}

const ProductCard = ({
  id,
  name,
  image,
  price,
  oldPrice,
  unit,
  rating,
  reviews,
  discount,
  onAddToCart,
}: ProductCardProps) => {
  return (
    <div
      className="
      group
      bg-white
      rounded-3xl
      border
      border-gray-100
      shadow-sm
      hover:shadow-xl
      transition-all
      duration-300
      overflow-hidden
      "
    >
      {/* Discount Badge */}
      <div className="relative
    group
    bg-white
    rounded-3xl
    border
    border-gray-100
    shadow-sm
    hover:shadow-xl
    transition-all
    duration-300
    overflow-hidden z-10 mt-4 ml-4">
        <span className="bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
          {discount}% OFF
        </span>
      </div>

      {/* Product Image */}
      <div className="h-64 flex items-center justify-center overflow-hidden p-6">
        <img
          src={image}
          alt={name}
          className="max-h-52 object-contain transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      {/* Product Details */}
      <div className="px-5 pb-5">
        <h3 className="text-lg font-medium text-zinc-800 line-clamp-2">
          {name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2">
          <Star
            size={16}
            className="fill-yellow-400 text-yellow-400"
          />

          <span className="text-sm font-medium">
            {rating}
          </span>

          <span className="text-sm text-gray-500">
            ({reviews})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-end justify-between mt-5">
          <div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold text-zinc-900">
                ${price.toFixed(2)}
              </span>

              <span className="text-gray-500 text-sm mb-1">
                /{unit}
              </span>
            </div>

            <span className="text-gray-400 line-through text-sm">
              ${oldPrice.toFixed(2)}
            </span>
          </div>

          {/* Add Button */}
          <button
            onClick={() => onAddToCart?.(id)}
            className="
            h-11
            w-11
            rounded-full
            bg-orange-500
            text-white
            flex
            items-center
            justify-center
            hover:bg-orange-600
            hover:scale-110
            transition
            "
          >
            <Plus size={22} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;