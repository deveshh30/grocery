import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";


const categories = [
  {
    id: 1,
    name: "Fruits",
    image:
      "../src/assets/fruits.png",
    route: "/category/fruits",
  },
  {
    id: 2,
    name: "Vegetables",
    image:
      "../src/assets/vegetables.png",
    route: "/category/vegetables",
  },
  {
    id: 3,
    name: "Bakery",
    image:
      "../src/assets/bakery.png",
    route: "/category/bakery",
  },
  {
    id: 4,
    name: "Beverages",
    image:
      "../src/assets/bottles.png",
    route: "/category/beverages",
  },
  {
    id: 5,
    name: "Dairy",
    image:
      "../src/assets/dairy.png",
    route: "/category/dairy",
  },
  {
    id: 6,
    name: "Snacks",
    image:
      "../src/assets/snacks.png",
    route: "/category/snacks",
  },
  {
    id: 7,
    name: "Frozen",
    image:
      "../src/assets/frozen.png",
    route: "/category/frozen",
  },
  {
    id : 8,
    name : "Grains",
    image : "../src/assets/kitchenn.png",
    route : "/category/grains"
  }
];

const Category = () => {
  const navigate = useNavigate();

  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({
      left: -350,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({
      left: 350,
      behavior: "smooth",
    });
  };

  return (
    <section className="px-6 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}

        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-4xl font-semibold text-zinc-800">
              Browse Categories
            </h2>

            <p className="text-zinc-500 mt-2">
              Find exactly what you need using categories
            </p>
          </div>

          <div className="hidden md:flex gap-3">
            <button
              onClick={scrollLeft}
              className="h-11 w-11 rounded-full border hover:bg-green-700 hover:text-white transition"
            >
              <ChevronLeft className="mx-auto" />
            </button>

            <button
              onClick={scrollRight}
              className="h-11 w-11 rounded-full border hover:bg-green-700 hover:text-white transition"
            >
              <ChevronRight className="mx-auto" />
            </button>
          </div>
        </div>

        {/* Categories */}

        <div
          ref={scrollRef}
          className="
          flex
          gap-6
          overflow-x-auto
          scroll-smooth
          pb-2
          [scrollbar-width:none]
          [-ms-overflow-style:none]
          [&::-webkit-scrollbar]:hidden
          "
        >
          {categories.map((category) => (
            <div
              key={category.id}
              onClick={() => navigate(category.route)}
              className="
              flex-shrink-0
              cursor-pointer
              group
              "
            >
              <div
                className="
                w-40
                h-40
                rounded-3xl
                bg-[#FFF8E8]
                border
                border-transparent
                group-hover:border-[#E9C46A]
                transition-all
                duration-300
                flex
                items-center
                justify-center
                shadow-sm
                hover:shadow-lg
                "
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-28 object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              <h3 className="text-center mt-4 font-medium text-zinc-700">
                {category.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Category;