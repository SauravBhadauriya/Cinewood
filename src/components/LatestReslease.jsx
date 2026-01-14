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

export default function LatestRelease() {
  const [latestRelease, setLatestRelease] = useState([]);

  useEffect(() => {
    async function fetchLatestRelease() {
      try {
        const res = await fetch("api/Latest-Reslease");
        const data = await res.json();
        setLatestRelease(data.LatestResleaseCard);
      } catch (error) {
        console.error("Failed to fetch card:", error);
      }
    }
    fetchLatestRelease();
  }, []);

  if (!latestRelease.length) return null;

  return (
    <>
    <div className="flex flex-col gap-4 pt-10 ">
      <div className="flex justify-center items-center text-center  ">
        <div className="text-white flex gap-2 rounded py-4 mt-2   text-center border-b-2 border-gray-500 bg-[#2D2727] w-300">
          <X className="ml-7 text-red-300"/>
          <p>
           <span className="text-red-600"> Avoid FAKE Copies of HDHub4u on Google,</span> Always use<span className="text-blue-800"> ChineWood.Tv</span> With
            VPN to get Official Domain & Follow us on Discord
          </p>
          <Instagram className="text-[#FB2275]" /> For Latest Updates.
        </div>
      </div>
      <div className="flex justify-center items-center  ">
        <div className="flex text-white p-4 rounded  bg-[#141414] w-300">
          <Flame />
          <h2>Latest Releases</h2>
        </div>
      </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 bg-black">
  {latestRelease.map((item, index) => (
    <Card key={index} className=" mt-4 bg-gray-800 text-white">
      <CardHeader className="p-0">
        <Image
          src={item.image}
          alt={item.title}
          width={288}
          height={320}
          className="object-cover rounded-t-xl"
        />
      </CardHeader>

      <CardContent>
        <CardTitle>{item.title}</CardTitle>
        <CardDescription>{item.description}</CardDescription>
      </CardContent>
    </Card>
  ))}
</div>
    </>
  );
}
