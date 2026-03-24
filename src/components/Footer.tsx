import { useState } from "react";
import { Link } from "react-router-dom";
import { LuminousSmileReviews } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";

const footerLinks = {
  "Practice Areas": [
    "Corporate Litigation",
    "Commercial Law",
    "Property & Conveyancing",
    "Family Law",
  ],
  Company: [
    "About Us",
    "Our Attorneys",
    "Testimonials",
    { label: "Insights", href: "/blogs" },
    { label: "FAQs", href: "/faqs" },
    "Contact",
  ],
  Legal: [
    "Privacy Policy",
    "Terms of Service",
    "Disclaimer",
    "POPIA Compliance",
    { label: "Unsubscribe from Newsletter", href: "#" },
  ],
};

const Footer = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast({ title: "Please enter a valid email", variant: "destructive" });
      return;
    }
    toast({ title: "Subscribed!", description: "You'll receive our latest updates." });
    setEmail("");
  };

  return (
    <footer className="gradient-cta-bg py-16 text-white">
      <div className="section-container">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/60">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => {
                  const label = typeof link === "string" ? link : link.label;
                  const href = typeof link === "string" ? "#" : link.href;
                  return (
                    <li key={label}>
                      {href.startsWith("/") ? (
                        <Link to={href} className="text-sm text-white/70 transition-colors duration-200 hover:text-white link-underline link-underline-light">
                          {label}
                        </Link>
                      ) : (
                        <a href={href} className="text-sm text-white/70 transition-colors duration-200 hover:text-white link-underline link-underline-light">
                          {label}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/60">
              Operating Hours
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              {Object.entries(LuminousSmileReviews.operatingHours).map(([day, hours]) => (
                <li key={day} className="flex items-center justify-between gap-4">
                  <span className="text-white/80">{day}</span>
                  <span>
                    {hours ? `${hours.open} - ${hours.close}` : "Closed"}
                  </span>
                </li>
              ))}
            </ul>

            {/* Newsletter */}
            <div className="mt-8">
              <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/60">
                Newsletter
              </h4>
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3 lg:flex-row">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 w-full min-w-0 lg:flex-1 rounded-full border border-white/20 bg-white/10 px-4 text-sm text-white placeholder:text-white/40 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/30"
                />
                <button
                  type="submit"
                  className="ai-chat-btn-shimmer h-11 shrink-0 rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground transition-all duration-300 hover:scale-105 hover:bg-accent/90"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/20 pt-8 md:flex-row">
          <p className="text-sm text-white/50">
            © 2025 Ithemba Lethu Web Services. All rights reserved.
          </p>
          <a href="#" className="text-sm text-white/50 transition-colors hover:text-white/80">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
