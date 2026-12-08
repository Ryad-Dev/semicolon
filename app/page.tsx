"use client";

import HomeHero from "../components/home/HomeHero";
import HomeMarquee from "../components/home/HomeMarquee";
import HomeIntro from "../components/home/HomeIntro";
import HomeTestimonials from "../components/home/HomeTestimonials";
import HomeCta from "../components/home/HomeCta";

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeMarquee />
      <HomeIntro />
      {/* <HomeTestimonials /> */}
      <HomeCta />
    </>
  );
}
