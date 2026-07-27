import { useState } from "react";
import { FileLock, MailIcon, User } from "lucide-react";

const Login = () => {
  const [isLoginState, setIsLoginState] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);

    // Replace this with your API call
    setTimeout(() => {
      setLoading(false);

      console.log({
        name,
        email,
        password,
      });

      window.location.href = "/";
    }, 1000);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Section */}
      <div
        className="hidden lg:flex relative bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-green-950/70"></div>

        <div className="relative z-10 flex flex-col justify-center items-center text-center text-white px-10">
          <h1 className="text-5xl font-bold mb-6">
            Welcome back to Instacart
          </h1>

          <p className="text-lg text-gray-200 max-w-md">
            Fresh groceries and organic produce,
            delivered to your doorstep.
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center justify-center bg-[#FFFCF8] px-6 py-10">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-green-900">
              Instacart
            </h1>

            <h2 className="text-3xl font-bold mt-6">
              {isLoginState
                ? "Sign in to your account"
                : "Create an account"}
            </h2>

            <p className="mt-2 text-gray-500">
              {isLoginState
                ? "Don't have an account?"
                : "Already have an account?"}

              <span
                onClick={() => setIsLoginState(!isLoginState)}
                className="text-orange-500 cursor-pointer ml-1 hover:underline"
              >
                {isLoginState ? "Create one" : "Sign In"}
              </span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            {!isLoginState && (
              <div>
                <label className="block mb-2 font-medium">
                  Full Name
                </label>

                <div className="relative">
                  <User
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    size={20}
                  />

                  <input
                    type="text"
                    placeholder="John Doe"
                    required
                    value={name}
                    onChange={(e) =>
                      setName(e.target.value)
                    }
                    className="w-full border border-gray-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-green-700 focus:border-green-700"
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block mb-2 font-medium">
                Email Address
              </label>

              <div className="relative">
                <MailIcon
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />

                <input
                  type="email"
                  placeholder="you@example.com"
                  required
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  className="w-full border border-gray-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-green-700 focus:border-green-700"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block mb-2 font-medium">
                Password
              </label>

              <div className="relative">
                <FileLock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />

                <input
                  type="password"
                  placeholder="••••••••"
                  required
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  className="w-full border border-gray-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-green-700 focus:border-green-700"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-900 hover:bg-green-800 disabled:opacity-70 text-white font-semibold py-3 rounded-xl transition duration-300"
            >
              {loading
                ? isLoginState
                  ? "Signing In..."
                  : "Creating Account..."
                : isLoginState
                ? "Sign In"
                : "Create Account"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;