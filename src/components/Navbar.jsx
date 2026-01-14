  "use client";

  import React, { useEffect, useState } from "react";
  import { usePathname } from "next/navigation";

  import { Input } from "@/components/ui/input";
  import { Search } from "lucide-react";
  import Image from "next/image";

  export default function Navbar() {
    const [navbarData, setNavbarData] = useState(null);
    const pathname = usePathname();

    useEffect(() => {
      async function fetchNavbar() {
        try {
          const res = await fetch("/api/Navbar");
          const data = await res.json();
          setNavbarData(data);
        } catch (error) {
          console.error("failed to fetch navbar:", err);
        }
      }
      fetchNavbar();
    }, []);

    if (!navbarData) return null; // or a loader

    return (
      <nav className="mb-0 pb-0  bg-black  text-white">
        <div>
          <div className="flex justify-around  items-center">
            <div>
              <a href={navbarData.logo.link}>
                <Image src={navbarData.logo.image} alt={navbarData.logo.title} height={180} width={200}/>
              </a>
            </div>
            <div className="flex gap-4 m-4">
              {navbarData.menu.map((item) => (
                <a className="border rounded p-1" href={item.path} key={item.id}>
                  {item.title}
                </a>
              ))}
            </div>
            <div className="">
              <Search className="absolute translate-2 text-gray-400" />
              <Input
                type="search"
                placeholder="Search here..."
                className="pl-10"
              />
            </div>
          </div>
        </div>
      </nav>
    );
  }
