
"use client";

import { useState } from "react";
import Hero from "../components/Hero";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Pricing from "../components/Pricing";
import Projects from "../components/Projects";
import Roadmap from "../components/Roadmap";
import Testimonials from "../components/Testimonials";

export default function Home() {

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-6 bg-zinc-900">
    <Header></Header>
     <Hero></Hero>
     <Roadmap></Roadmap>
     {/* <Projects></Projects> */}
     {/* <Testimonials></Testimonials> */}
     <Pricing></Pricing>
     <Footer></Footer>
    </div>
  );
}
