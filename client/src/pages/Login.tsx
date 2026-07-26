import { useState } from "react"
import { FileLock, MailIcon } from "lucide-react";

const Login = () => {
  const[isLoginState , setIsLoginState] = useState(true);
  const[name , setName] = useState("");
  const[email , setEmail] = useState("");
  const[password , setPassword] = useState("");
  const[loading , setLoading] = useState(false);

  const handleSubmit = async ( e : React.SubmitEvent) => {
    e.preventDefault()
    setLoading(true);
    setTimeout(() => window.location.href = "/" , 1000)
  }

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
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-green-950/70"></div>

        <div className="relative z-10 flex flex-col items-center justify-center text-center px-10 text-white">
          <h1 className="text-5xl font-bold mb-5">
            Welcome back to Instacart
          </h1>

          <p className="text-lg text-gray-200 max-w-md">
            Fresh groceries and organic produce,
            delivered to your doorstep.
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center justify-center bg-[#FFFCF8] px-6">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-green-900">
              Instacart
            </h1>

            <h2 className="text-3xl font-bold mt-6">
              Sign in to your account
            </h2>

            <p className="mt-2 text-gray-500">
              Don't have an account?
              <span className="text-orange-500 cursor-pointer ml-1 hover:underline">
                Create one
              </span>
            </p>
          </div>

          {/* Form */}
          <form className="space-y-6">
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
                  className="w-full border border-gray-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-green-800 focus:ring-2 focus:ring-green-700"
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
                  className="w-full border border-gray-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-green-800 focus:ring-2 focus:ring-green-700"
                />
              </div>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-green-900 hover:bg-green-800 text-white font-semibold py-3 rounded-xl transition duration-300"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login







