import React, { useState } from "react";
import { Receipt, Send, CheckCircle2 } from "lucide-react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-white border-t border-slate-200/80 text-slate-600 mt-auto">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a href="/" className="inline-flex items-center gap-x-2.5 group">
              <div className="p-2 bg-orange-50 rounded-xl group-hover:bg-orange-100 transition">
                <Receipt className="text-orange-500 w-5 h-5" />
              </div>
              <span className="text-xl tracking-tight text-slate-800">
                <strong className="font-bold text-slate-900">Todo</strong>List
              </span>
            </a>

            <p className="text-sm text-slate-500 leading-relaxed max-w-sm">
              Stay focused, organize your daily tasks, and accomplish more every day with a clean, distraction-free workspace.
            </p>
          </div>

          {/* Product Links */}
          <div className="lg:col-span-2 space-y-3">
            <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Product
            </h5>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/" className="hover:text-[#0095FF] transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/todo" className="hover:text-[#0095FF] transition">
                  My Todos
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-[#0095FF] transition">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Account Links */}
          <div className="lg:col-span-2 space-y-3">
            <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Account
            </h5>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/signIn" className="hover:text-[#0095FF] transition">
                  Sign In
                </a>
              </li>
              <li>
                <a href="/signUp" className="hover:text-[#0095FF] transition">
                  Create Account
                </a>
              </li>
              <li>
                <a href="#support" className="hover:text-[#0095FF] transition">
                  Help & Support
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter / Tips */}
          <div className="lg:col-span-4 space-y-3">
            <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Stay Productive
            </h5>
            <p className="text-sm text-slate-500">
              Get weekly productivity tips and feature updates straight to your inbox.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-blue-50 border border-blue-100 text-xs font-medium text-[#0095FF]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Thanks for subscribing! We&apos;ll keep you posted.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-3.5 py-2.5 text-sm text-slate-800 bg-slate-50 border border-slate-300 rounded-xl placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0095FF] transition"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="px-4 py-2.5 rounded-xl bg-[#0095FF] hover:bg-[#0081E0] active:scale-[0.98] text-white text-sm font-semibold inline-flex items-center gap-1.5 shadow-sm transition cursor-pointer shrink-0"
                >
                  <span>Join</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-slate-600">TodoList</span>. All rights reserved.
          </p>

          <p>
            Designed for clear daily focus &amp; productivity
          </p>

          <div className="flex items-center gap-5">
            <a href="#privacy" className="hover:text-[#0095FF] transition">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-[#0095FF] transition">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;