"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Search, Menu } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
  const [navbarData, setNavbarData] = useState(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    async function fetchNavbar() {
      try {
        const res = await fetch("/api/Navbar");
        const data = await res.json();
        setNavbarData(data);
      } catch (error) {
        console.error("failed to fetch navbar:", error);
      }
    }
    fetchNavbar();
  }, []);

  if (!navbarData) return null;

  return (
    <nav className="bg-black text-white border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Top bar */}
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <a href={navbarData.logo.link}>
            <Image
              src={navbarData.logo.image}
              alt={navbarData.logo.title}
              width={160}
              height={60}
              priority
            />
          </a>

          {/* Desktop menu */}
          <div className="hidden md:flex gap-4">
            {navbarData.menu.map((item) => (
              <a
                key={item.id}
                href={item.path}
                className={`px-3 py-1 rounded text-sm ${
                  pathname === item.path
                    ? "bg-white text-black"
                    : "hover:bg-gray-800"
                }`}
              >
                {item.title}
              </a>
            ))}
          </div>

          {/* Search (desktop) */}
          <div className="hidden md:block relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <Input
              type="search"
              placeholder="Search here..."
              className="pl-9 bg-gray-900 border-gray-700 text-white"
            />
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setOpen(!open)}
          >
            <Menu />
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden pb-4">
              <div className="relative mt-2">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <Input
                  type="search"
                  placeholder="Search here..."
                  className="pl-9 bg-gray-900 border-gray-700 text-white"
                />
              </div>
            <div className="flex flex-col gap-2">
              {navbarData.menu.map((item) => (
                <a
                  key={item.id}
                  href={item.path}
                  className="px-3 py-2 rounded hover:bg-gray-800"
                >
                  {item.title}
                </a>
              ))}

            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
