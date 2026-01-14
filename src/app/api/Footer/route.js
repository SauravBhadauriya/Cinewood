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
      { id: 1, title: "Terms Of Use", path: "/terms-of-use" },
      { id: 2, title: "Privacy Policy", path: "/privacy-policy" },
      { id: 3, title: "About", path: "/about" },
      { id: 4, title: "Blog", path: "/blog" },
      { id: 5, title: "FAQ", path: "/faq" },
    ],
  });
}







