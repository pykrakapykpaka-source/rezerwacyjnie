"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import logo from "@/public/logo.png";
const Header = () => {
  const [isExamplesOpen, setIsExamplesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsExamplesOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const examples = [
    { name: "Restauracja", href: "/przyklady/restauracja" },
    { name: "Salon fryzjerski", href: "/przyklady/salon-fryzjerski" },
    { name: "Gabinet lekarski", href: "/przyklady/gabinet-lekarski" },
    { name: "Studio tatuażu", href: "/przyklady/studio-tatuazu" },
    { name: "Salon kosmetyczny", href: "/przyklady/salon-kosmetyczny" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <span className="text-xl font-bold text-gray-900">
                rezerwacyjnie.pl
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link
              href="/jak-to-dziala"
              className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
            >
              Jak to działa
            </Link>
            <Link
              href="/demo"
              className="text-blue-600 hover:text-blue-700 px-3 py-2 text-sm font-medium transition-colors duration-200 font-semibold"
            >
              🚀 Demo
            </Link>
            <Link
              href="/wycena"
              className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
            >
              Wycena
            </Link>
            <Link
              href="/kontakt"
              className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
            >
              Kontakt
            </Link>
            <Link
              href="/blog"
              className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
            >
              Blog
            </Link>

            {/* Examples Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsExamplesOpen(!isExamplesOpen)}
                className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200 flex items-center"
              >
                Przykłady
                <svg
                  className={`ml-1 h-4 w-4 transition-transform duration-200 ${
                    isExamplesOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {isExamplesOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-md shadow-lg border border-gray-200 py-2 z-50">
                  {examples.map((example) => (
                    <Link
                      key={example.href}
                      href={example.href}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors duration-150"
                    >
                      {example.name}
                    </Link>
                  ))}
                  <div className="border-t border-gray-200 mt-2 pt-2">
                    <Link
                      href="/demo-test"
                      className="block px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50 transition-colors duration-150"
                    >
                      🚀 DEMO TEST
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-blue-600 p-2"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                href="/jak-to-dziala"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
              >
                Jak to działa
              </Link>
              <Link
                href="/demo"
                className="block px-3 py-2 text-base font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-md font-semibold"
              >
                🚀 Demo
              </Link>
              <Link
                href="/wycena"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
              >
                Wycena
              </Link>
              <Link
                href="/kontakt"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
              >
                Kontakt
              </Link>
              <Link
                href="/blog"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
              >
                Blog
              </Link>

              {/* Mobile Examples */}
              <div className="px-3 py-2">
                <div className="text-base font-medium text-gray-700 mb-2">
                  Przykłady
                </div>
                <div className="pl-4 space-y-1">
                  {examples.map((example) => (
                    <Link
                      key={example.href}
                      href={example.href}
                      className="block px-3 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-md"
                    >
                      {example.name}
                    </Link>
                  ))}
                  <Link
                    href="/demo-test"
                    className="block px-3 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50 rounded-md"
                  >
                    🚀 DEMO TEST
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
