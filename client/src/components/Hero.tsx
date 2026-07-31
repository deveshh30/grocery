import { ArrowRight, Leaf } from "lucide-react";

const Hero = () => {
  return (
    <section className="px-4 py-4 sm:px-6 sm:py-6 mt-8">
      <div
        className="relative h-[500px] overflow-hidden rounded-[28px] bg-cover bg-center sm:h-[560px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=2000&q=80')",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-green-950/85 via-green-900/60 to-transparent"></div>

        {/* Content */}
        <div className="relative z-10 flex h-full items-center">
          <div className="max-w-2xl px-6 sm:px-10 lg:px-16">
            {/* Badge */}

            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#4B6C3B]/70 px-4 py-2 text-sm font-semibold text-[#FFD08A] shadow-md backdrop-blur-md">
              <Leaf size={16} />
              Farm-Fresh & Organic
            </div>

            {/* Heading */}

            <h1
              className="mt-6 text-white leading-[1.05]"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2.3rem, 4vw, 3.4rem)",
                fontWeight: 700,
              }}
            >
              Nourish your home
              <br />
              with{" "}
              <span className="text-[#F7B955]">
                Earth's finest
              </span>
            </h1>

            {/* Paragraph */}

            <p className="mt-5 max-w-xl text-base leading-7 text-gray-200 sm:text-lg lg:text-[20px] lg:leading-8">
              Fresh, organic groceries delivered from local farms
              to your doorstep. Quality you can taste,
              convenience you deserve.
            </p>

            {/* Buttons */}

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <button className="group flex items-center gap-2 rounded-full bg-[#F59E0B] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-orange-500 sm:px-6 sm:py-3.5 sm:text-base">
                Shop Now

                <ArrowRight
                  size={20}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

              <button className="rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20 sm:px-6 sm:py-3.5 sm:text-base">
                Browse Categories
              </button>
            </div>
          </div>
        </div>

        {/* Decorative Blur */}

        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-green-700/20 blur-3xl"></div>

        <div className="absolute top-10 right-10 h-56 w-56 rounded-full bg-yellow-400/10 blur-3xl"></div>
      </div>
    </section>
  );
};

export default Hero;