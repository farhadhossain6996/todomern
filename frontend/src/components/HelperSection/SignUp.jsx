import React, { useState } from "react";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router";

function SignUp() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Password এবং Confirm Password মিলছে না!");
      return;
    }
    console.log("SignUp Data:", formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F4F6F9] px-4 py-8 font-sans">
      <div className="w-full max-w-[380px] bg-white rounded-3xl shadow-[0_10px_35px_rgba(0,0,0,0.06)] px-7 py-9">
        {/* Heading & Subtitle */}
        <div className="text-center mb-7">
          <h2 className="text-[28px] font-bold text-[#333333]">Sign Up</h2>
          <p className="text-sm text-gray-500 mt-1">Create a new account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* UserName Field */}
          <div className="relative group">
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder=" "
              value={formData.name}
              onChange={handleChange}
              className="peer w-full h-12 px-3.5 text-sm text-gray-800 bg-white border border-gray-300 rounded-lg transition-all duration-200 hover:border-[#0095FF] focus:border-[1.5px] focus:border-[#0095FF] focus:outline-none not-placeholder-shown:border-[1.5px] not-placeholder-shown:border-[#0095FF]"
            />
            <label
              htmlFor="name"
              className="pointer-events-none absolute left-3 bg-white px-1.5 transition-all duration-200
              top-1/2 -translate-y-1/2 text-sm text-gray-500
              group-hover:-top-2.5 group-hover:translate-y-0 group-hover:text-xs group-hover:font-medium group-hover:text-[#0095FF]
              peer-focus:-top-2.5 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:font-medium peer-focus:text-[#0095FF]
              peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:translate-y-0 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:font-medium peer-not-placeholder-shown:text-[#0095FF]"
            >
              UserName
            </label>
          </div>

          {/* Email Field */}
          <div className="relative group">
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder=" "
              value={formData.email}
              onChange={handleChange}
              className="peer w-full h-12 px-3.5 text-sm text-gray-800 bg-white border border-gray-300 rounded-lg transition-all duration-200 hover:border-[#0095FF] focus:border-[1.5px] focus:border-[#0095FF] focus:outline-none not-placeholder-shown:border-[1.5px] not-placeholder-shown:border-[#0095FF]"
            />
            <label
              htmlFor="email"
              className="pointer-events-none absolute left-3 bg-white px-1.5 transition-all duration-200
              top-1/2 -translate-y-1/2 text-sm text-gray-500
              group-hover:-top-2.5 group-hover:translate-y-0 group-hover:text-xs group-hover:font-medium group-hover:text-[#0095FF]
              peer-focus:-top-2.5 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:font-medium peer-focus:text-[#0095FF]
              peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:translate-y-0 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:font-medium peer-not-placeholder-shown:text-[#0095FF]"
            >
              Email
            </label>
          </div>

          {/* Password Field */}
          <div className="relative group">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              required
              placeholder=" "
              value={formData.password}
              onChange={handleChange}
              className="peer w-full h-12 pl-3.5 pr-11 text-sm text-gray-800 bg-white border border-gray-300 rounded-lg transition-all duration-200 hover:border-[#0095FF] focus:border-[1.5px] focus:border-[#0095FF] focus:outline-none not-placeholder-shown:border-[1.5px] not-placeholder-shown:border-[#0095FF]"
            />
            <label
              htmlFor="password"
              className="pointer-events-none absolute left-3 bg-white px-1.5 transition-all duration-200
              top-1/2 -translate-y-1/2 text-sm text-gray-500
              group-hover:-top-2.5 group-hover:translate-y-0 group-hover:text-xs group-hover:font-medium group-hover:text-[#0095FF]
              peer-focus:-top-2.5 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:font-medium peer-focus:text-[#0095FF]
              peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:translate-y-0 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:font-medium peer-not-placeholder-shown:text-[#0095FF]"
            >
              Password
            </label>

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 cursor-pointer"
            >
              {showPassword ? <EyeIcon size={20} /> : <EyeOffIcon size={20} />}
            </button>
          </div>

          {/* Confirm Password Field */}
          <div className="relative group">
            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              required
              placeholder=" "
              value={formData.confirmPassword}
              onChange={handleChange}
              className="peer w-full h-12 px-3.5 text-sm text-gray-800 bg-white border border-gray-300 rounded-lg transition-all duration-200 hover:border-[#0095FF] focus:border-[1.5px] focus:border-[#0095FF] focus:outline-none not-placeholder-shown:border-[1.5px] not-placeholder-shown:border-[#0095FF]"
            />
            <label
              htmlFor="confirmPassword"
              className="pointer-events-none absolute left-3 bg-white px-1.5 transition-all duration-200
              top-1/2 -translate-y-1/2 text-sm text-gray-500
              group-hover:-top-2.5 group-hover:translate-y-0 group-hover:text-xs group-hover:font-medium group-hover:text-[#0095FF]
              peer-focus:-top-2.5 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:font-medium peer-focus:text-[#0095FF]
              peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:translate-y-0 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:font-medium peer-not-placeholder-shown:text-[#0095FF]"
            >
              Confirm Password
            </label>
          </div>

          {/* Sign Up Button */}
          <button
            type="submit"
            className="w-full h-12 mt-2 bg-[#0095FF] hover:bg-[#0081E0] active:scale-[0.99] text-white text-[15px] font-semibold rounded-lg transition cursor-pointer"
          >
            Sign Up
          </button>
        </form>

        {/* Sign In Link */}
        <p className="text-center text-xs text-gray-400 mt-4">
          Already have an account?{" "}
          <Link
            to="/signIn"
            className="text-[#0095FF] font-medium hover:underline"
          >
            Sign In
          </Link>
        </p>

        {/* Divider */}
        <div className="flex items-center my-5">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="mx-3 text-xs text-gray-400">or</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        {/* Google Sign Up Button */}
        <button
          type="button"
          onClick={() => console.log("Google Sign Up Clicked")}
          className="w-full h-12 flex items-center justify-center gap-2.5 bg-white border border-gray-800 hover:bg-gray-50 active:scale-[0.99] text-gray-900 text-sm font-medium rounded-lg transition cursor-pointer"
        >
          <FcGoogle size={20} />
          <span>Sign up with Google</span>
        </button>
      </div>
    </div>
  );
}

export default SignUp;