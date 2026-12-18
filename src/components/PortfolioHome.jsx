"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import BackgroundCanvas from "./BackgroundCanvas";
import Navbar from "./Navbar";
import Hero from "./Hero";
import LazySection from "./LazySection";
import { showreelData } from "@/data/portfolioData";
const About = dynamic(() => import("./About"), { loading: () => null });
const Services = dynamic(() => import("./Services"), { loading: () => null });
const Projects = dynamic(() => import("./Projects"), { loading: () => null });
const Showreel = dynamic(() => import("./Showreel"), { loading: () => null });
const Process = dynamic(() => import("./Process"), { loading: () => null });
const Contact = dynamic(() => import("./Contact"), { loading: () => null });
const Footer = dynamic(() => import("./Footer"), { loading: () => null });
const VideoModal = dynamic(() => import("./VideoModal"), { ssr: false });

export default function PortfolioHome() {
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [selectedServiceForContact, setSelectedServiceForContact] = useState("");

  const handleOpenShowreel = () => {
    setActiveModalProject({
      code: "SHOWREEL 2026",
      title: showreelData.title,
      subtitle: showreelData.tagline,
      category: "MASTER SHOWREEL",
      description: showreelData.description,
      videoUrl: showreelData.videoUrl,
      duration: showreelData.duration,
      resolution: showreelData.quality,
      tags: ["AI Video", "Master Edit", "Sound Design", "Cinematic 4K"],
      client: "Ali Imran Portfolio",
      role: "AI Visual Creator & Video Editor",
    });
  };

  const handleSelectService = (serviceTitle) => {
    setSelectedServiceForContact(serviceTitle);
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#071109] text-[#F5F5EF] selection:bg-[#A8F542] selection:text-[#071109] overflow-x-hidden">
      <BackgroundCanvas />
      <Navbar />

      <main className="relative z-10 flex flex-col">
        <Hero onOpenShowreel={handleOpenShowreel} />

        <LazySection id="about" minHeight="28rem" rootMargin="160px 0px">
          <About />
        </LazySection>

        <LazySection id="services" minHeight="32rem" rootMargin="160px 0px">
          <Services onSelectService={handleSelectService} />
        </LazySection>

        <LazySection id="projects" minHeight="40rem" rootMargin="200px 0px">
          <Projects onOpenProject={(proj) => setActiveModalProject(proj)} />
        </LazySection>

        <LazySection id="showreel" minHeight="24rem" rootMargin="160px 0px">
          <Showreel onPlayShowreel={handleOpenShowreel} />
        </LazySection>

        <LazySection id="process" minHeight="22rem" rootMargin="120px 0px">
          <Process />
        </LazySection>

        <LazySection id="contact" minHeight="28rem" rootMargin="160px 0px">
          <Contact selectedService={selectedServiceForContact} />
        </LazySection>
      </main>

      <LazySection minHeight="6rem" rootMargin="80px 0px">
        <Footer />
      </LazySection>

      <VideoModal
        isOpen={!!activeModalProject}
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </div>
  );
}