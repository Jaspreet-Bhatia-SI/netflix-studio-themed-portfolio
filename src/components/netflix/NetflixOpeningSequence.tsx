"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const TIMELINE = [
  { at: 300, beat: 1 },
  { at: 1900, beat: 2 },
  { at: 2700, beat: 3 },
  { at: 3400, beat: 4 },
  { at: 4300, beat: 5 },
  { at: 5000, beat: 6 },
];

export default function NetflixOpeningSequence({
  onDone,
}: {
  onDone: () => void;
}) {
  const [reduced, setReduced] = useState(false);
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setReduced(true);
      setBeat(6);
      return;
    }
    const timers = TIMELINE.map(({ at, beat: b }) =>
      window.setTimeout(() => setBeat(b), at)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter") onDone();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[120] overflow-hidden bg-black select-none"
      exit={{ opacity: 0, scale: 1.04, filter: "blur(12px)" }}
      transition={{ duration: reduced ? 0.2 : 0.9, ease: EASE }}
      role="dialog"
      aria-label="Opening titles"
    >
      {/* Letterbox bars */}
      <motion.div
        className="absolute inset-x-0 top-0 z-30 h-[7vh] bg-black"
        initial={{ y: 0 }}
        animate={{ y: beat >= 6 ? "-100%" : 0 }}
        transition={{ duration: 1.2, ease: EASE }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 z-30 h-[7vh] bg-black"
        initial={{ y: 0 }}
        animate={{ y: beat >= 6 ? "100%" : 0 }}
        transition={{ duration: 1.2, ease: EASE }}
      />

      {/* Projector flicker light */}
      <motion.div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 55%, rgba(229,19,43,0.22), transparent 70%)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: beat >= 2 ? [0, 0.9, 0.5, 1] : 0 }}
        transition={{ duration: 1.4 }}
      />

      {/* Studio card */}
      <AnimatePresence>
        {beat === 1 && (
          <motion.div
            key="studio"
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.6 }}
          >
            <motion.p
              className="text-xs font-semibold text-neutral-400 sm:text-sm"
              initial={{ letterSpacing: "0.2em", opacity: 0 }}
              animate={{ letterSpacing: "0.6em", opacity: 1 }}
              transition={{ duration: 1.6, ease: EASE }}
            >
              A JASPREET BHATIA ORIGINAL
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Portrait */}
      <motion.div
        className="absolute inset-x-0 bottom-0 z-0 mx-auto flex h-[68vh] max-w-[900px] items-end justify-center"
        initial={{
          opacity: 0,
          scale: 1.12,
          filter: "blur(18px) brightness(0.3)",
        }}
        animate={
          beat >= 4 ? { opacity: 1, scale: 1, filter: "blur(0px) brightness(1)" } : {}
        }
        transition={{ duration: 1.6, ease: EASE }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/profile-series-nobg.png"
          alt="Jaspreet Bhatia"
          className="h-full w-auto max-w-none object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_55%,transparent_98%)]"
        />
      </motion.div>
      <div
        aria-hidden
        className="absolute inset-0 z-[1] bg-[radial-gradient(70%_60%_at_50%_40%,transparent_30%,rgba(0,0,0,0.85)_100%)]"
      />

      {/* Title */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">
        <motion.h1
          className="max-w-[94vw] font-black uppercase leading-[0.86] text-[#f5f2eb] drop-shadow-[0_8px_40px_rgba(0,0,0,0.8)]"
          style={{
            fontSize: "clamp(2.2rem, 8.5vw, 9rem)",
            fontFamily: "'Bebas Neue', 'Impact', sans-serif",
          }}
          initial={{
            opacity: 0,
            scale: 1.3,
            filter: "blur(20px)",
            letterSpacing: "0.5em",
          }}
          animate={
            beat >= 2
              ? {
                  opacity: 1,
                  scale: 1,
                  filter: "blur(0px)",
                  letterSpacing: "0.04em",
                  y: beat >= 4 ? "-30vh" : 0,
                }
              : {}
          }
          transition={{ duration: 1.3, ease: EASE }}
        >
          JASPREET BHATIA
        </motion.h1>
        <motion.p
          className="text-xs font-bold tracking-[0.35em] text-red-500 [text-shadow:0_2px_20px_rgba(0,0,0,0.9)] sm:text-lg sm:tracking-[0.7em]"
          initial={{ opacity: 0, letterSpacing: "0.9em" }}
          animate={
            beat >= 3
              ? {
                  opacity: 1,
                  letterSpacing: "0.45em",
                  y: beat >= 4 ? "-30vh" : 0,
                }
              : {}
          }
          transition={{ duration: 1.1, ease: EASE }}
        >
          THE STUDIO
        </motion.p>
      </div>

      {/* Role + Play */}
      <div className="absolute inset-x-0 bottom-[9vh] z-20 flex flex-col items-center gap-6 px-4 text-center">
        <motion.p
          className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f5f2eb]/90 sm:text-sm sm:tracking-[0.4em]"
          initial={{ opacity: 0, y: 14 }}
          animate={beat >= 5 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
        >
          FULL-STACK AI ENGINEER &nbsp;•&nbsp; CLOUD &amp; LINUX &nbsp;•&nbsp; AUTONOMOUS AGENTS
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={beat >= 6 ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <button
            type="button"
            onClick={onDone}
            tabIndex={beat >= 6 ? 0 : -1}
            className="group flex items-center gap-3 rounded-full bg-[#f5f2eb] px-9 py-4 text-base font-bold tracking-wide text-[#09090d] shadow-[0_0_60px_rgba(229,19,43,0.45)] transition hover:scale-105 hover:bg-white active:scale-95"
          >
            <span className="text-lg transition-transform group-hover:scale-125">
              ▶
            </span>{" "}
            PLAY
          </button>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={onDone}
        className="absolute right-4 top-[calc(7vh+12px)] z-40 rounded-full border border-white/20 px-4 py-2 text-[11px] font-semibold tracking-[0.2em] text-neutral-300 transition hover:border-white/60 hover:text-white"
      >
        SKIP INTRO
      </button>
    </motion.div>
  );
}
