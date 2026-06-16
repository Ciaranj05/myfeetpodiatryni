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
      className="relative flex min-h-[calc(100svh-6rem)] items-center overflow-hidden border-b border-border bg-[#c9eeec] px-5 py-16 sm:px-8 lg:min-h-[42rem] lg:py-24"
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
        <div className="max-w-[50rem] text-left">
          <motion.p
            initial={fadeUpInitial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, ease: heroEase, delay: reduceMotion ? 0 : 0.42 }}
            className="text-xs font-semibold uppercase tracking-[0.22em] text-primary"
          >
            Foot health and movement care in Ballymena
          </motion.p>

          <motion.h1
            initial={fadeUpInitial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, ease: heroEase, delay: reduceMotion ? 0 : 0.54 }}
            className="mt-7 max-w-[48rem] font-heading text-[clamp(2.25rem,4.45vw,4.05rem)] font-medium leading-[1.12] text-[#263033]"
          >
            Helping you move comfortably and feel confident on your feet.
          </motion.h1>

          <motion.p
            initial={fadeUpInitial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, ease: heroEase, delay: reduceMotion ? 0 : 0.68 }}
            className="mt-8 max-w-[42rem] text-base leading-8 text-[#4d5a5f] sm:text-lg sm:leading-8"
          >
            My Feet Podiatry provides professional foot and lower limb care for people who want to stay active,
            comfortable and well looked after by an experienced local team.
          </motion.p>

          <motion.div
            initial={fadeUpInitial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, ease: heroEase, delay: reduceMotion ? 0 : 0.82 }}
            className="mt-11 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href={clinic.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-14 items-center justify-center rounded-lg bg-primary px-7 text-base font-semibold text-white shadow-[0_14px_34px_rgba(109,184,178,0.24)] transition hover:bg-[#5aa8a2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#c9eeec]"
            >
              Book appointment
            </a>
            <a
              href={`tel:${clinic.phone}`}
              className="inline-flex h-14 items-center justify-center gap-2 rounded-lg border border-[#263033]/18 bg-white/44 px-7 text-base font-semibold text-[#263033] backdrop-blur-md transition hover:bg-white/72 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263033] focus-visible:ring-offset-2 focus-visible:ring-offset-[#c9eeec]"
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
