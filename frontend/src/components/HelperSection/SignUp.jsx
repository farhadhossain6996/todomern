import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";
import api from "../../api/axios";

const hasActiveSession = () => {
  try {
    const raw = localStorage.getItem("user");
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    const source = parsed?.others || parsed?.user || parsed;
    return Boolean(source?._id || source?.id || source?.email);
  } catch {
    return false;
  }
};

function SignUp() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (hasActiveSession()) {
      navigate("/todo", { replace: true });
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim();

    if (
      !cleanName ||
      !cleanEmail ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      toast.warn("Please fill in all required fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      toast.warn("Please enter a valid email address.");
      return;
    }

    if (formData.password.length < 6) {
      toast.warn("Password must be at least 6 characters long.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match. Please check and try again.");
      return;
    }

    try {
      setSubmitting(true);

      const res = await api.post("/api/v1/register", {
        username: cleanName,
        email: cleanEmail,
        password: formData.password,
      });

      const data = res.data || {};
      const user = data.others || data.user || data.data?.others || data.data?.user;

      if (user && (user._id || user.email)) {
        localStorage.setItem("user", JSON.stringify(user));
        window.dispatchEvent(new Event("auth-change"));
        toast.success(data.message || "Welcome! Account created.");
        navigate("/todo", { replace: true });
        return;
      }

      toast.success(data.message || "Registration successful! Please sign in.");
      navigate("/signIn", { state: { email: cleanEmail }, replace: true });
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Registration failed. Please try again.";
      toast.error(msg);
      console.error("SignUp error:", error.response?.data || error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F4F6F9] px-4 py-8 font-sans">
      <div className="w-full max-w-[380px] bg-white rounded-3xl shadow-[0_10px_35px_rgba(0,0,0,0.06)] px-7 py-9">
        <div className="text-center mb-7">
          <h2 className="text-[28px] font-bold text-[#333333]">Sign Up</h2>
          <p className="text-sm text-gray-500 mt-1">Create a new account</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="relative group">
            <input
              id="name"
              name="name"
              type="text"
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

          <div className="relative group">
            <input
              id="email"
              name="email"
              type="email"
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

          <div className="relative group">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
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

          <div className="relative group">
            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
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

          <button
            type="submit"
            disabled={submitting}
            className="w-full h-12 mt-2 bg-[#0095FF] hover:bg-[#0081E0] disabled:opacity-60 active:scale-[0.99] text-white text-[15px] font-semibold rounded-lg transition cursor-pointer"
          >
            {submitting ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-4">
          Already have an account?{" "}
          <Link to="/signIn" className="text-[#0095FF] font-medium hover:underline">
            Sign In
          </Link>
        </p>

        <div className="flex items-center my-5">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="mx-3 text-xs text-gray-400">or</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        <button
          type="button"
          onClick={() => toast.info("Google Sign Up is not connected yet.")}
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