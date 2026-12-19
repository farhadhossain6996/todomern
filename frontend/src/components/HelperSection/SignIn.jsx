import React, { useState } from "react";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import api from "../../api/axios";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";

function SignIn() {
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: location.state?.email || "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (formError) setFormError("");
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const showValidationError = (message) => {
    setFormError(message);
    toast.warn(message);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanEmail = formData.email.trim();
    if (!cleanEmail || !formData.password) {
      showValidationError("Please enter both email and password.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      showValidationError("Please enter a valid email address.");
      return;
    }

    try {
      setSubmitting(true);
      setFormError("");

      const res = await api.post("/api/v1/signin", {
        email: cleanEmail,
        password: formData.password,
      });

      const data = res.data || {};
      const token = data.token || data.accessToken || data.data?.token;
      const rawUser =
        data.others ||
        data.user ||
        data.data?.others ||
        data.data?.user ||
        (data._id || data.email ? data : null);

      const user = rawUser?.others || rawUser?.user || rawUser;

      if (!user || (!user._id && !user.email)) {
        throw new Error("Sign-in succeeded, but user session data was missing.");
      }

      if (token) {
        localStorage.setItem("token", token);
      }
      localStorage.setItem("user", JSON.stringify(user));
      window.dispatchEvent(new Event("auth-change"));

      toast.success(data.message || "Signed in successfully!");
      navigate("/todo", { replace: true });
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Invalid email or password.";
      setFormError(msg);
      toast.error(msg);
      console.error("SignIn error:", error.response?.data || error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F4F6F9] px-4 py-8 font-sans">
      <div className="w-full max-w-[380px] bg-white rounded-3xl shadow-[0_10px_35px_rgba(0,0,0,0.06)] px-7 py-9">
        <h2 className="text-[28px] font-bold text-center text-[#333333] mb-7">
          Sign In
        </h2>

        {formError && (
          <div
            role="alert"
            className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
          >
            {formError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Email Field */}
          <div className="relative group">
            <input
              id="email"
              name="email"
              type="email"
              placeholder=" "
              autoComplete="email"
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
              placeholder=" "
              autoComplete="current-password"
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
              aria-label="Toggle password visibility"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 cursor-pointer"
            >
              {showPassword ? <EyeIcon size={20} /> : <EyeOffIcon size={20} />}
            </button>
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end">
            <a
              href="#forgot-password"
              onClick={(e) => {
                e.preventDefault();
                toast.info("Password reset is not connected yet.");
              }}
              className="text-xs text-[#0095FF] font-medium hover:underline"
            >
              Forgot password?
            </a>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full h-12 bg-[#0095FF] hover:bg-[#0081E0] disabled:opacity-60 active:scale-[0.99] text-white text-[15px] font-semibold rounded-lg transition cursor-pointer"
          >
            {submitting ? "Signing In..." : "Sign In"}
          </button>
        </form>

        {/* Sign Up Link */}
        <p className="text-center text-xs text-gray-400 mt-4">
          Don&apos;t have an account?{" "}
          <Link
            to="/signUp"
            className="text-[#0095FF] font-medium hover:underline"
          >
            Sign Up
          </Link>
        </p>

        {/* Divider */}
        <div className="flex items-center my-5">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="mx-3 text-xs text-gray-400">or</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        {/* Google Sign In Button */}
        <button
          type="button"
          onClick={() => toast.info("Google Sign In is not connected yet.")}
          className="w-full h-12 flex items-center justify-center gap-2.5 bg-white border border-gray-800 hover:bg-gray-50 active:scale-[0.99] text-gray-900 text-sm font-medium rounded-lg transition cursor-pointer"
        >
          <FcGoogle size={20} />
          <span>Sign in with Google</span>
        </button>
      </div>
    </div>
  );
}

export default SignIn;