import * as React from "react";
import { cn } from "@/lib/utils";
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
  Truck,
  RotateCcw,
  ShieldCheck,
  Headphones,
  CreditCard,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

const Footer = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <footer
      ref={ref}
      className={cn(
        "bg-white text-zinc-600 mt-16 border-t border-zinc-200",
        className
      )}
      {...props}
    >


      {/* ── Main footer grid ─────────────────────────────────────────── */}
      <div className="container mx-auto px-4 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-2 space-y-5">
            <div>
              <h2 className="text-2xl font-extrabold text-zinc-900 tracking-tight">
                Khmer<span className="text-blue-600">Software</span>
              </h2>
              <p className="text-sm text-zinc-500 mt-3 leading-relaxed max-w-xs">
                Your trusted marketplace for software systems, service solutions, and digital products. Transform your business with our comprehensive software solutions.
              </p>
            </div>

            {/* Contact info */}
            <div className="space-y-2.5">
              {[
                { icon: Phone, text: "+855 (12) 345-6789" },
                { icon: Mail, text: "support@khmersoftware.com" },
                { icon: MapPin, text: "Phnom Penh, Cambodia" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2.5 text-sm text-zinc-500 hover:text-zinc-900 transition-colors cursor-default">
                  <Icon className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
                  {text}
                </div>
              ))}
            </div>

            {/* Social icons */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-3">
                Follow Us
              </p>
              <div className="flex gap-2">
                {[
                  { icon: Facebook, label: "Facebook", hover: "hover:bg-blue-600 hover:border-blue-600 hover:text-white" },
                  { icon: Twitter, label: "Twitter / X", hover: "hover:bg-sky-500 hover:border-sky-500 hover:text-white" },
                  { icon: Instagram, label: "Instagram", hover: "hover:bg-pink-600 hover:border-pink-600 hover:text-white" },
                  { icon: Youtube, label: "YouTube", hover: "hover:bg-red-600 hover:border-red-600 hover:text-white" },
                ].map(({ icon: Icon, label, hover }) => (
                  <button
                    key={label}
                    aria-label={label}
                    className={cn(
                      "w-9 h-9 rounded-lg border border-zinc-200 bg-white flex items-center justify-center text-zinc-500 transition-all duration-200",
                      hover
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Shop links */}
          <div>
            <h4 className="text-xs font-semibold text-zinc-900 uppercase tracking-widest mb-5">Categories</h4>
            <ul className="space-y-3">
              {["Business Software", "E-commerce", "Finance & Accounting", "Marketing Tools", "Development Tools", "Security Solutions"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-zinc-500 hover:text-blue-600 inline-flex items-center gap-1 transition-colors duration-150 group">
                    <ChevronRight className="h-3 w-3 text-zinc-300 group-hover:text-blue-500 transition-colors" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Account links */}
          <div>
            <h4 className="text-xs font-semibold text-zinc-900 uppercase tracking-widest mb-5">Account</h4>
            <ul className="space-y-3">
              {["My Account", "License Management", "Purchase History", "Support Tickets", "Billing", "API Access"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-zinc-500 hover:text-blue-600 inline-flex items-center gap-1 transition-colors duration-150 group">
                    <ChevronRight className="h-3 w-3 text-zinc-300 group-hover:text-blue-500 transition-colors" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xs font-semibold text-zinc-900 uppercase tracking-widest mb-5">Newsletter</h4>
            <p className="text-sm text-zinc-500 mb-4 leading-relaxed">
              Get the latest software updates, exclusive deals, and industry insights — straight to your inbox.
            </p>
            <div className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 min-w-0 bg-white border border-zinc-200 rounded-lg px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-3 py-2 transition-colors shrink-0">
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <p className="text-[11px] text-zinc-400">
                By subscribing, you agree to our{" "}
                <a href="#" className="underline hover:text-zinc-600 transition-colors">Privacy Policy</a>.
              </p>
            </div>

            {/* Payment methods */}
            <div className="mt-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-3">
                We Accept
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  {
                    name: "Visa",
                    icon: (
                      <svg viewBox="0 0 24 16" className="h-4 w-4">
                        <rect width="24" height="16" rx="2" fill="#1A1F71" />
                        <text x="12" y="11" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">VISA</text>
                      </svg>
                    )
                  },
                  {
                    name: "MC",
                    icon: (
                      <svg viewBox="0 0 24 16" className="h-4 w-4">
                        <rect width="24" height="16" rx="2" fill="#EB001B" />
                        <rect x="8" width="16" height="16" rx="2" fill="#F79E1B" />
                        <circle cx="12" cy="8" r="6" fill="#FF5F00" />
                        <text x="12" y="11" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold">MC</text>
                      </svg>
                    )
                  },
                  {
                    name: "Amex",
                    icon: (
                      <svg viewBox="0 0 24 16" className="h-4 w-4">
                        <rect width="24" height="16" rx="2" fill="#006FCF" />
                        <text x="12" y="11" textAnchor="middle" fill="white" fontSize="6" fontWeight="bold">AMEX</text>
                      </svg>
                    )
                  },
                  {
                    name: "PayPal",
                    icon: (
                      <svg viewBox="0 0 24 16" className="h-4 w-4">
                        <rect width="24" height="16" rx="2" fill="#003087" />
                        <text x="12" y="11" textAnchor="middle" fill="white" fontSize="6" fontWeight="bold">PayPal</text>
                      </svg>
                    )
                  },
                  {
                    name: "Apple Pay",
                    icon: (
                      <svg viewBox="0 0 24 16" className="h-4 w-4">
                        <rect width="24" height="16" rx="2" fill="#000000" />
                        <path d="M12 4c-0.5 0-1 0.4-1 1s0.5 1 1 1 1-0.4 1-1-0.5-1-1-1zm-2 3c-0.6 0-1 0.4-1 1v3c0 0.6 0.4 1 1 1s1-0.4 1-1V8c0-0.6-0.4-1-1-1zm4 0c-0.6 0-1 0.4-1 1v3c0 0.6 0.4 1 1 1s1-0.4 1-1V8c0-0.6-0.4-1-1-1z" fill="white" />
                      </svg>
                    )
                  },
                ].map(({ name, icon }) => (
                  <div
                    key={name}
                    className="flex items-center gap-1 bg-white border border-zinc-200 rounded-md px-2 py-1 shadow-sm"
                  >
                    {icon}
                    <span className="text-[10px] font-medium text-zinc-500">{name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ──────────────────────────────────────────────── */}
      <div className="border-t border-zinc-100 bg-zinc-50">
        <div className="container mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-zinc-400 text-center sm:text-left">
            © {new Date().getFullYear()} Khmer Software. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-1">
            {["Privacy Policy", "Terms of Service", "Cookie Settings", "Accessibility", "Sitemap"].map((link) => (
              <a key={link} href="#" className="text-xs text-zinc-400 hover:text-zinc-700 transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = "Footer";

export { Footer };