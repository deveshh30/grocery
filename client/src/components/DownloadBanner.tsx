import { Apple, Play } from "lucide-react";

const DownloadBanner = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="bg-[#0A4A26] rounded-[32px] overflow-hidden">
        <div className="grid lg:grid-cols-2 items-center min-h-[360px]">

          {/* Left Side */}
          <div className="px-12 lg:px-16 py-14">

            <h2 className="text-5xl leading-tight font-bold text-white max-w-lg">
              Get fresh groceries in minutes
            </h2>

            <p className="text-green-100 mt-6 text-lg leading-8 max-w-md">
              Download the Instacart app for exclusive deals,
              real-time tracking and the freshest selection
              delivered right to your door.
            </p>

            <div className="flex gap-4 mt-10">

              <button className="bg-white hover:bg-gray-100 transition rounded-2xl px-8 py-4 flex items-center gap-3 font-semibold text-zinc-800 shadow">
                <Apple size={22} />
                App Store
              </button>

              <button className="bg-white/10 hover:bg-white/20 transition border border-white/10 rounded-2xl px-8 py-4 flex items-center gap-3 font-semibold text-white">
                <Play size={20} />
                Google Play
              </button>

            </div>

          </div>

          {/* Right Side */}
          <div className="flex justify-center lg:justify-end px-10">
            <img
              src="/src/assets/vector Background Removed.png"
              alt="Delivery"
              className="w-[400px] object-contain mr-20"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default DownloadBanner;