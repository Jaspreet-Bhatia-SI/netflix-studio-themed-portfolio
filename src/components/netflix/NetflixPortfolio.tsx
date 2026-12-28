"use client";

import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import NetflixOpeningSequence from "./NetflixOpeningSequence";
import NetflixCustomCursor from "./NetflixCustomCursor";
import NetflixHero from "./NetflixHero";
import NetflixAbout from "./NetflixAbout";
import NetflixExpertise from "./NetflixExpertise";
import NetflixSkills from "./NetflixSkills";
import NetflixProjects from "./NetflixProjects";
import NetflixContact from "./NetflixContact";
import NetflixFooter from "./NetflixFooter";

export default function NetflixPortfolio() {
  const [introOpen, setIntroOpen] = useState(true);

  return (
    <main className="relative min-h-screen bg-[#050505] text-white selection:bg-red-600 selection:text-white md:cursor-none">
      <AnimatePresence>
        {introOpen && (
          <NetflixOpeningSequence onDone={() => setIntroOpen(false)} />
        )}
      </AnimatePresence>
      <NetflixCustomCursor />
      <NetflixHero />
      <NetflixAbout />
      <NetflixExpertise />
      <NetflixSkills />
      <NetflixProjects />
      <NetflixContact />
      <NetflixFooter />
    </main>
  );
}
