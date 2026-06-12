"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/data";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-border/60 bg-bg/80 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="#home" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-hover">
              <span className="font-heading text-sm font-bold text-bg">S</span>
            </span>
            <span className="font-heading text-xl font-semibold tracking-tight text-title">
              {siteConfig.name}
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-meta transition-colors hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <div className="flex items-center gap-3">
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-meta transition-colors hover:text-accent"
                aria-label="X"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M9.65665 6.98825L14.5178 1H13.0556L9.00332 6.0094L5.66667 1.00821H1L6.5222 9.27497L1.79332 15H3.25555L7.19889 10.2867L10.3333 14.9836H15L9.65665 6.98002V6.98825ZM3.25555 2.24205H5.06776L12.7522 13.7579H10.94L3.25555 2.24205Z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-meta transition-colors hover:text-accent"
                aria-label="Instagram"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8.02609 4.40527C6.04061 4.40527 4.42969 6.01609 4.42969 8.00168C4.42969 9.98727 6.04061 11.5981 8.02609 11.5981C10.0117 11.5981 11.6225 9.98727 11.6225 8.00168C11.6225 6.01609 10.0117 4.40527 8.02609 4.40527Z" />
                  <path d="M14.9851 5.11604C14.9524 4.37216 14.8321 3.86076 14.6597 3.41762C14.482 2.94723 14.2085 2.5261 13.8502 2.17601C13.5001 1.82047 13.0762 1.5442 12.6112 1.36921C12.1655 1.19689 11.6568 1.0766 10.9129 1.0438C10.1635 1.00823 9.92557 1 8.02481 1C6.12404 1 5.88613 1.00823 5.13948 1.04102C4.3956 1.07382 3.8842 1.19422 3.44116 1.36644C2.97067 1.5442 2.54954 1.8177 2.19945 2.17601C1.84391 2.5261 1.56775 2.95001 1.39265 3.41495C1.22033 3.86076 1.10004 4.36939 1.06724 5.11326C1.03166 5.86269 1.02344 6.10061 1.02344 8.00137C1.02344 9.90213 1.03166 10.14 1.06446 10.8867C1.09726 11.6306 1.21766 12.142 1.38998 12.5851C1.56775 13.0555 1.84391 13.4766 2.19945 13.8267C2.54954 14.1823 2.97345 14.4585 3.43838 14.6335C3.8842 14.8058 4.39282 14.9261 5.13681 14.9589C5.88335 14.9918 6.12137 15 8.02213 15C9.9229 15 10.1608 14.9918 10.9075 14.9589C11.6513 14.9261 12.1627 14.8058 12.6058 14.6335C13.5467 14.2698 14.2905 13.5259 14.6543 12.5851C14.8265 12.1393 14.9469 11.6306 14.9797 10.8867C15.0125 10.14 15.0207 9.90213 15.0207 8.00137C15.0207 6.10061 15.0179 5.86269 14.9851 5.11604Z" />
                </svg>
              </a>
            </div>
            <Link href="#contact" className="btn-primary">
              Get in Touch
            </Link>
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-title lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed inset-y-0 right-0 z-[70] w-full max-w-sm border-l border-border bg-bg-2 p-6 lg:hidden"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-heading text-lg font-semibold">Menu</span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="rounded-lg p-2 text-meta hover:text-title"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <nav className="flex flex-col gap-4">
                {siteConfig.nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="border-b border-border/50 py-3 text-lg text-title transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <Link
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="btn-primary mt-8 w-full"
              >
                Get in Touch
              </Link>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
