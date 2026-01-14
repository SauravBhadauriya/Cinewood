"use client"
import React, {useEffect, useState} from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
// import Image from "next/image"






export function HeroBanner() {
  const [heroImages, setHeroImages] = useState([]);
  
  useEffect(() => {
    async function fetchHeroBanner(){
    try {
      const res = await fetch("/api/Hero")
      const data = await res.json();
      setHeroImages(data.HeroImg);
    } catch (error) {
      console.error("failed to fetch hero:", err);
    }
  }
  fetchHeroBanner();
  }, []);

  if (!heroImages.length) return null;

  return (
  <Carousel className="mt-0 pt-0 ">
  <CarouselContent  >
    {heroImages.map((item) => (
    <CarouselItem key={item.id}>
      <img 
      src={item.image} 
      alt={item.title} 
      className="w-full h-auto"
      />
      </CarouselItem>
))}
  </CarouselContent>

</Carousel>

  );
}