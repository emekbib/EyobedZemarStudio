import { useState } from "react";
import { Instagram, Youtube, Mail, Phone, ArrowUp, Copy, Check } from "lucide-react";

export default function Footer() {
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);

  const handleCopy = (value: string, type: "email" | "phone") => {
    navigator.clipboard?.writeText(value);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  // Check Check Mic Check
  return (
    <footer className="bg-cream border-t border-dark/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <img
              src="/assets/images/Asset_3.png"
              alt="Zemar Music Studio"
              className="h-16 w-auto mb-4"
            />
            <p className="font-manrope text-dark/50 max-w-sm leading-relaxed">
              Music production and guitar instruction. Helping artists and
              students find their sound since 2014.
            </p>
            {/* Social */}
            <div className="flex gap-3 mt-6">
              <a
                href="https://www.instagram.com/obedtho/"
                target="_blank"
                rel="noopener noreferrer"
                className="relative w-10 h-10 rounded-full bg-dark/5 flex items-center justify-center hover:bg-accent transition-all group"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4 text-dark/60 group-hover:text-dark transition-colors" />
                <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-dark px-2.5 py-1 font-manrope text-[11px] font-medium text-cream opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                  @obedtho
                </span>
              </a>
              <a
                href="https://www.youtube.com/@zemarguitaroffficial"
                target="_blank"
                rel="noopener noreferrer"
                className="relative w-10 h-10 rounded-full bg-dark/5 flex items-center justify-center hover:bg-accent transition-all group"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4 text-dark/60 group-hover:text-dark transition-colors" />
                <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-dark px-2.5 py-1 font-manrope text-[11px] font-medium text-cream opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                  @zemarguitaroffficial
                </span>
              </a>
              <a
                href="mailto:eyobedtho@gmail.com"
                className="relative w-10 h-10 rounded-full bg-dark/5 flex items-center justify-center hover:bg-accent transition-all group"
                aria-label="Email eyobedtho@gmail.com"
              >
                <Mail className="w-4 h-4 text-dark/60 group-hover:text-dark transition-colors" />
                <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-dark px-2.5 py-1 font-manrope text-[11px] font-medium text-cream opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                  eyobedtho@gmail.com
                </span>
              </a>
              <a
                href="tel:+14047517255"
                className="relative w-10 h-10 rounded-full bg-dark/5 flex items-center justify-center hover:bg-accent transition-all group"
                aria-label="Call (404) 751-7255"
              >
                <Phone className="w-4 h-4 text-dark/60 group-hover:text-dark transition-colors" />
                <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-dark px-2.5 py-1 font-manrope text-[11px] font-medium text-cream opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                  (404) 751-7255
                </span>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <p className="font-manrope font-bold text-sm text-dark mb-4 uppercase tracking-wide">
              Explore
            </p>
            <ul className="space-y-2.5">
              {[
                { label: "About", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Portfolio", href: "#portfolio" },
                { label: "Lessons", href: "#lessons" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-manrope text-sm text-dark/50 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-manrope font-bold text-sm text-dark mb-4 uppercase tracking-wide">
              Contact
            </p>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-2">
                <a
                  href="mailto:eyobedtho@gmail.com"
                  className="font-manrope text-sm text-dark/50 hover:text-primary transition-colors"
                >
                  eyobedtho@gmail.com
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy("eyobedtho@gmail.com", "email")}
                  className="p-1 rounded-md text-dark/30 hover:text-primary hover:bg-dark/5 transition-colors"
                  aria-label="Copy email address"
                  title="Copy email"
                >
                  {copied === "email" ? (
                    <Check className="w-3.5 h-3.5 text-primary" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </li>
              <li className="flex items-center gap-2">
                <a
                  href="tel:+14047517255"
                  className="font-manrope text-sm text-dark/50 hover:text-primary transition-colors"
                >
                  (404) 751-7255
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy("4047517255", "phone")}
                  className="p-1 rounded-md text-dark/30 hover:text-primary hover:bg-dark/5 transition-colors"
                  aria-label="Copy phone number"
                  title="Copy phone number"
                >
                  {copied === "phone" ? (
                    <Check className="w-3.5 h-3.5 text-primary" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </li>
              <li>
                <span className="font-manrope text-sm text-dark/50">
                  Eyobed Thomas
                </span>
              </li>
              <li className="font-manrope text-sm text-dark/50">
                Mon–Sat, 10am–8pm
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-12 pt-8 border-t border-dark/10">
          <p className="font-manrope text-xs text-dark/40">
            © {new Date().getFullYear()} Zemar Music Studio. All rights reserved.
          </p>
          <a
            href="#home"
            className="flex items-center gap-2 font-manrope text-xs text-dark/40 hover:text-primary transition-colors group"
          >
            Back to top
            <span className="w-7 h-7 rounded-full bg-dark/5 flex items-center justify-center group-hover:bg-accent transition-all">
              <ArrowUp className="w-3.5 h-3.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
