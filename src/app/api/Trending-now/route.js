import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    ActionMOviesImg: [
      { id: 1, title: "Aavesham", image: "/img/HeroBanner/Aavesham.webp" },
      { id: 2, title: "A Thursday", image: "/img/HeroBanner/AThursday.webp" },
      { id: 3, title: "Bhuj", image: "/img/HeroBanner/Bhuj.avif" },
      { id: 4, title: "Cuttputlli", image: "/img/HeroBanner/Cuttputlli.webp" },
      { id: 5, title: "IB71", image: "/img/HeroBanner/IB71.avif" },
      { id: 6, title: "Kabir Singh", image: "/img/HeroBanner/KabirSingh.avif" },
      { id: 7, title: "Kill", image: "/img/HeroBanner/Kill.avif" },
      { id: 8, title: "Lokah", image: "/img/HeroBanner/Lokah.avif" },
      { id: 9, title: "Mass Jathara", image: "/img/HeroBanner/MassJathara.avif" },
      { id: 10, title: "Mirai", image: "/img/HeroBanner/Mirai.avif" },
      { id: 11, title: "Robinhood", image: "/img/HeroBanner/Robinhood.avif" },
      { id: 12, title: "Salaar", image: "/img/HeroBanner/Salaar.avif" },
      { id: 13, title: "SInghum Returns", image: "/img/HeroBanner/SInghumReturns.webp" },
    ],
  });
}
