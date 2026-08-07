import { Mail } from "lucide-react";

const Newsletter = () => {
  return (
    <section className="bg-[#faf7f2] py-24 px-6">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-sm border border-gray-100 py-20 px-8">

        <div className="flex justify-center mb-5">
          <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center">
            <Mail className="text-[#164b2c]" size={26} />
          </div>
        </div>

        <h2 className="text-5xl font-semibold text-center text-zinc-900">
          Subscribe to our Newsletter
        </h2>

        <p className="mt-5 text-center text-gray-500 text-lg max-w-2xl mx-auto leading-8">
          Get weekly updates on fresh produce, seasonal offers,
          and exclusive discounts right to your inbox.
        </p>

        <form className="mt-10 flex justify-center gap-4 flex-wrap">

          <input
            type="email"
            placeholder="Enter your email address"
            className="
            w-[420px]
            h-14
            rounded-xl
            border
            border-gray-200
            px-6
            outline-none
            focus:border-[#1f5d38]
            "
          />

          <button
            className="
            h-14
            px-10
            rounded-xl
            bg-[#164b2c]
            text-white
            font-semibold
            hover:bg-[#1d6139]
            transition
            "
          >
            Subscribe
          </button>

        </form>

      </div>
    </section>
  );
};

export default Newsletter;