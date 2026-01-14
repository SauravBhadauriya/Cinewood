import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    HeroImg: [
      { id: 1, title: "Pyar ya Paisa", image: "/img/HeroBanner/PyarYaPaisa.avif" },
      { id: 2, title: "Anantha", image: "/img/HeroBanner/Anantha.avif" },
      { id: 3, title: "BA Pass 2", image: "/img/HeroBanner/BAPass2.avif" },
      { id: 4, title: "Bigg Boss", image: "/img/HeroBanner/BiggBoss.avif" },
      { id: 5, title: "Down Town Abbey", image: "/img/HeroBanner/DownTonAbbey.avif" },
    ],
  });
}
