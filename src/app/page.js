// import { HeroBanner } from "@/components/Hero";
// import ActionMovies from "@/components/ActionMovies";
// import { HeroBanner } from "@/components/Hero";
import LatestReslease from "@/components/LatestReslease";

import Image from "next/image";


export default function Home() {
  return (
    <div className=" min-h-screen items-center justify-center bg-black font-sans dark:bg-black">
      {/* <HeroBanner/> */}
      <LatestReslease/>
      {/* <ActionMovies/> */}
    </div>
  );
}
