"use client";

import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import Image from "next/image";

export const Footer = () => {
  const [footerData, setFooterData] = useState(null);
  const pathname = usePathname();

  useEffect(() => {
    async function fetchFooter() {
      try {
        const res = await fetch("/api/Footer");
        const data = await res.json();
        setFooterData(data);
      } catch (error) {
        console.error("failed to fetch footer:", error);
      }
    }
    fetchFooter();
  }, []);

  if (!footerData) return null;

  return (
    <footer className="bg-black text-white ">
      {/* Top section */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Logo */}
            <a href={footerData.logo.link}>
              <Image
                src={footerData.logo.image}
                alt={footerData.logo.title}
                width={160}
                height={60}
              />
            </a>

            {/* Menu */}
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              {footerData.menu.map((item) => (
                <a
                  key={item.id}
                  href={item.path}
                  className="hover:underline"
                >
                  {item.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom copyright */}
      <div className="text-center py-4 text-gray-400 text-sm">
        {new Date().getFullYear()} © CineWood.tv | All Rights Reserved.
      </div>
    </footer>
  );
};
