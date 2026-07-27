import { useState } from "react";
import { Truck, Zap, X } from "lucide-react";

const Banner = () => {
  const [showBanner, setShowBanner] = useState(() => {
    return sessionStorage.getItem("banner_dismissed") !== "true";
  });

  const dismissBanner = () => {
    setShowBanner(false);
    sessionStorage.setItem("banner_dismissed", "true");
  };

  if (!showBanner) return null;

  return (
    <div className="relative bg-green-900 text-white text-sm">
      <div className="mx-auto max-w-7xl flex items-center justify-center gap-8 px-6 py-3">
        <div className="flex items-center gap-2">
          <Truck size={16} />
          <span>Free delivery on orders above $20</span>
        </div>

        <div className="hidden md:block h-5 w-px bg-green-700" />

        <div className="flex items-center gap-2">
          <Zap size={16} className="text-yellow-400" />
          <span>Farm-fresh produce delivered daily</span>
        </div>
      </div>

      <button
        onClick={dismissBanner}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white transition"
      >
        <X size={18} />
      </button>
    </div>
  );
};

export default Banner; 