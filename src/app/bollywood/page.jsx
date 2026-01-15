    "use client";
    import React, { useEffect, useState } from "react";
    import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    } from "@/components/ui/card";
    import Image from "next/image";
    import { Flame, Instagram, X } from "lucide-react";

    export default function Bollywood() {
    const [bollywood, setBollywood] = useState([]);

    useEffect(() => {
        async function fetchBollywood() {
        try {
            const res = await fetch("/api/Bollywood");
            const data = await res.json();
            setBollywood(data.BollywoodMoviesCard);
        } catch (error) {
            console.error("Failed to fetch card:", error);
        }
        }
        fetchBollywood();
    }, []);

    if (!bollywood.length) return null;

    return (
        <>
        <div className="flex flex-col gap-4  py-10 bg-black ">
            <div className="flex justify-center items-center text-center ">
            <div className="text-white flex gap-2 rounded py-4 mt-2   text-center border-b-2 border-gray-500 bg-[#2D2727] w-300">
                <X className="ml-7 text-red-300" />
                <p>
                <span className="text-red-600">
                    {" "}
                    Avoid FAKE Copies of HDHub4u on Google,
                </span>{" "}
                Always use<span className="text-blue-800">
                    {" "}
                    ChineWood.Tv
                </span>{" "}
                With VPN to get Official Domain & Follow us on Discord
                </p>
                <Instagram className="text-[#FB2275]" /> For Latest Updates.
            </div>
            </div>
            <div className="flex justify-center items-center  ">
            <div className="flex text-white p-4 rounded  bg-[#141414] w-300">
                <h2>Go to HomePage 🏠</h2>
            </div>
            </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 pb-16 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-10 justify-items-center  text-center bg-black">
                {bollywood.map((item, index) => (
                  <Card key={index} className="w-56  bg-gray-800 text-white">
                    <CardHeader className="p-0 ">
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={300}
                        height={420}
                        className="w-full h-80 object-cover rounded-t-xl"
                      />
        
                      <CardTitle className="mt-2 text-sm text-center">
                        {item.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{item.description}</CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
        {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-10 justify-items-center  text-center bg-black">
            {bollywood.map((item, index) => (
               <Card className="w-50 bg-gray-800 text-white">
  <CardHeader className="p-0">
    <Image
      src={item.image}
      alt={item.title}
      width={288}
      height={400}
      className="h-80 w-50 rounded-t-xl object-cover"
    />
    <CardTitle className="p-2">{item.title}</CardTitle>
  </CardHeader>

  <CardContent>
    <CardDescription className="text-sm text-gray-300">
      {item.description}
    </CardDescription>
  </CardContent>
</Card>

            ))}
        </div> */}
        </>
    );
    }
