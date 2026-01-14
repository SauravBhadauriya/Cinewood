import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    logo: {
      title: "CineWood",
      image: "/img/logo/logo.png",
      link: "/",
    },
    menu: [
      { id: 1, title: "CineWood Home 🏠", path: "/" },
      { id: 2, title: "Bollywood", path: "/bollywood" },
      { id: 3, title: "Hollywood", path: "/hollywood" },
      { id: 4, title: "Hindi Dubbed", path: "/hindi-dubbed" },
      { id: 5, title: "South Hindi", path: "/south-hindi" },
      { id: 6, title: "Web Series", path: "/web-series" },
      { id: 7, title: "18+", path: "/adult" },
    ],
  });
}
