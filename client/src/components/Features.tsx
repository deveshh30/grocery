import {
  Truck,
  Leaf,
  Clock3,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Free Delivery",
    subtitle: "Orders over $20",
  },
  {
    icon: Leaf,
    title: "100% Organic",
    subtitle: "Certified products",
  },
  {
    icon: Clock3,
    title: "Same Day",
    subtitle: "Express delivery",
  },
  {
    icon: ShieldCheck,
    title: "Secure Pay",
    subtitle: "Safe checkout",
  },
];

const Features = () => {
  return (
    <section className="px-4 pb-6 mt-10 sm:px-6">
      <div className="mx-auto max-w-[88%] rounded-[24px] border border-zinc-200 bg-white shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className={`flex items-center gap-4 px-5 py-5 transition-all duration-300 hover:bg-zinc-50 sm:px-6 sm:py-6 ${
                  index !== features.length - 1
                    ? "lg:border-r border-zinc-200"
                    : ""
                }`}
              >
                {/* Icon */}
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-green-50 text-green-700">
                  <Icon size={22} strokeWidth={2} />
                </div>

                {/* Text */}
                <div>
                  <h3 className="text-base font-semibold text-zinc-800">
                    {feature.title}
                  </h3>

                  <p className="mt-1 text-sm text-zinc-500">
                    {feature.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;