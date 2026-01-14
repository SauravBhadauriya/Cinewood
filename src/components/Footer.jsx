"use client";

import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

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
        console.error("failed to fetch footer:", err);
      }
    }
    fetchFooter();
  }, []);

  if (!footerData) return null; // or a loader

  return (
    <>
      <div className=" bg-black text-white h-60">
        <div className="flex justify-around gap-150 items-center border-b-2 h-40">
          <div>
            <a href={footerData.logo.link}>
              <img
                src={footerData.logo.image}
                alt={footerData.logo.title}
                height={150}
                width={200}
              />
            </a>
          </div>
          <div className="flex gap-4 m-4">
            {footerData.menu.map((item) => (
              <a className="border rounded p-1" href={item.path} key={item.id}>
                {item.title}
              </a>
            ))}
          </div>
        </div>
        <div className="w-full text-center py-4 text-gray-500 text-sm">
          {new Date().getFullYear()} © ChineWood.Tv | All Rights Reserved.
        </div>
      </div>
    </>
  );
};
