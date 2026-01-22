"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/#about" },
  { name: "Services", href: "/#services" },
  { name: "Demand Sample", href: "/demand-sample" },
  { name: "Contact", href: "/#contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent",
        scrolled
          ? "bg-primary-950 border-primary-900 shadow-lg py-2" // Dark Green background
          : "bg-transparent py-4",
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo Area */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:bg-primary-500 transition-colors">
              V
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-tight transition-colors text-white">
                VISION
              </span>
              <span className="text-xs tracking-wider transition-colors text-primary-400">
                INTERNATIONAL
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors relative after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:h-[2px] after:w-0 after:bg-secondary-500 after:transition-all hover:after:w-full hover:text-secondary-400",
                  "text-white" // Always white text on the dark/transparent background
                )}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/#contact"
              className="px-5 py-2 rounded-full font-medium text-sm transition-all bg-secondary-500 text-primary-950 hover:bg-secondary-400"
            >
              Get Started
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X
                className={cn(
                  "h-6 w-6",
                  scrolled ? "text-gray-900" : "text-white",
                )}
              />
            ) : (
              <Menu
                className={cn(
                  "h-6 w-6",
                  scrolled ? "text-gray-900" : "text-white",
                )}
              />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-600 hover:text-primary-600 font-medium py-2 border-b border-gray-50 last:border-0"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-col gap-3 mt-2 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-3 text-gray-500 text-sm">
                  <Phone className="h-4 w-4" />
                  <span>+977-1-1234567</span>
                </div>
                <div className="flex items-center gap-3 text-gray-500 text-sm">
                  <Mail className="h-4 w-4" />
                  <span>info@visioninte.com</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
