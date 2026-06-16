"use client";

import { Phone } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { clinic } from "@/lib/content";

const heroEase = [0.25, 0.1, 0.25, 1] as const;

export function HeroMotion() {
  const reduceMotion = useReducedMotion();

  const heroInitial = reduceMotion ? false : { opacity: 0 };
  const fadeUpInitial = reduceMotion ? false : { opacity: 0, y: 14 };
  const visualInitial = reduceMotion ? false : { opacity: 0, scale: 1.02 };

  return (
    <motion.section
      initial={heroInitial}
      animate={{ opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.4, ease: heroEase, delay: reduceMotion ? 0 : 0.08 }}
      className="relative flex min-h-[calc(100svh-6rem)] items-center overflow-hidden border-b border-border bg-[#c9eeec] px-5 py-14 sm:px-8 lg:min-h-[42rem] lg:py-20"
    >
      <motion.div
        initial={visualInitial}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 1, ease: heroEase, delay: reduceMotion ? 0 : 0.18 }}
        className="myfeet-motion-graphic"
        aria-hidden="true"
      >
        <span className="myfeet-motion-graphic__wash" />
        <span className="myfeet-motion-graphic__ambient" />
        <span className="myfeet-motion-graphic__streaks" />
        {Array.from({ length: 6 }).map((_, index) => (
          <span
            key={index}
            className={`myfeet-motion-graphic__spotlight myfeet-motion-graphic__spotlight--${index + 1}`}
          />
        ))}
        <span className="myfeet-motion-graphic__veil" />
      </motion.div>

      <div className="relative z-10 mx-auto flex w-full max-w-[70rem] items-center">
        <div className="max-w-[52rem] text-left">
          <motion.p
            initial={fadeUpInitial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, ease: heroEase, delay: reduceMotion ? 0 : 0.42 }}
            className="text-xs font-bold uppercase tracking-[0.34em] text-primary"
          >
            Foot health and movement care in Ballymena
          </motion.p>

          <motion.h1
            initial={fadeUpInitial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, ease: heroEase, delay: reduceMotion ? 0 : 0.54 }}
            className="mt-6 max-w-[50rem] font-heading text-[clamp(2.45rem,5.2vw,4.6rem)] font-semibold leading-[1.05] text-black"
          >
            Helping you move comfortably and feel confident on your feet.
          </motion.h1>

          <motion.p
            initial={fadeUpInitial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, ease: heroEase, delay: reduceMotion ? 0 : 0.68 }}
            className="mt-7 max-w-[44rem] text-lg leading-8 text-[#253135] sm:text-xl sm:leading-9"
          >
            My Feet Podiatry provides professional foot and lower limb care for people who want to stay active,
            comfortable and well looked after by an experienced local team.
          </motion.p>

          <motion.div
            initial={fadeUpInitial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, ease: heroEase, delay: reduceMotion ? 0 : 0.82 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href={clinic.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-14 items-center justify-center rounded-lg bg-primary px-7 text-base font-bold text-white shadow-[0_14px_34px_rgba(109,184,178,0.28)] transition hover:bg-[#5aa8a2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#c9eeec]"
            >
              Book appointment
            </a>
            <a
              href={`tel:${clinic.phone}`}
              className="inline-flex h-14 items-center justify-center gap-2 rounded-lg border border-black/20 bg-white/42 px-7 text-base font-bold text-black backdrop-blur-md transition hover:bg-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-[#c9eeec]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call clinic
            </a>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
