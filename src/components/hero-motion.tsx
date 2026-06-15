"use client";

import Image from "next/image";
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
      className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden border-b border-border bg-[#c9eeec] px-5 py-14 sm:px-8 lg:py-16"
    >
      <motion.div
        initial={visualInitial}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 1, ease: heroEase, delay: reduceMotion ? 0 : 0.18 }}
        className="myfeet-motion-graphic"
        aria-hidden="true"
      >
        <span className="myfeet-motion-graphic__wash" />
        <span className="myfeet-motion-graphic__streaks" />
        <span className="myfeet-motion-graphic__sphere myfeet-motion-graphic__sphere--one" />
        <span className="myfeet-motion-graphic__sphere myfeet-motion-graphic__sphere--two" />
        <span className="myfeet-motion-graphic__sphere myfeet-motion-graphic__sphere--three" />
        <span className="myfeet-motion-graphic__sphere myfeet-motion-graphic__sphere--four" />
        <span className="myfeet-motion-graphic__veil" />
      </motion.div>

      <div className="relative z-10 mx-auto flex w-full max-w-[116rem] flex-col items-center text-center">
        <div className="flex w-full flex-col items-center">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, ease: heroEase, delay: reduceMotion ? 0 : 0.42 }}
            className="mb-28 rounded-[1.15rem] border border-white/72 bg-white/58 px-8 py-5 shadow-[0_24px_70px_rgba(77,85,91,0.12)] backdrop-blur-md sm:mb-32 lg:mb-36"
          >
            <Image
              src="/brand/myfeet-logo-color.svg"
              alt="My Feet Podiatry"
              width={260}
              height={60}
              priority
              className="h-auto w-[16.25rem]"
            />
          </motion.div>

          <motion.h1
            initial={fadeUpInitial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, ease: heroEase, delay: reduceMotion ? 0 : 0.6 }}
            className="font-heading text-[clamp(3.05rem,5.2vw,5.1rem)] font-bold leading-[1.05] text-black"
          >
            Foot Pain holding you Back?
          </motion.h1>

          <motion.p
            initial={fadeUpInitial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, ease: heroEase, delay: reduceMotion ? 0 : 0.72 }}
            className="mt-10 max-w-[108rem] font-heading text-[clamp(3.2rem,5.15vw,5.45rem)] font-normal leading-[1.12] text-black"
          >
            Helping you move comfortably, stay active and enjoy life with healthy feet.
          </motion.p>

          <motion.div
            initial={fadeUpInitial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, ease: heroEase, delay: reduceMotion ? 0 : 0.88 }}
            className="mt-20 w-full max-w-[49rem]"
          >
            <a
              href={clinic.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-[5.125rem] w-full items-center justify-center rounded-[1.05rem] border border-black/85 bg-transparent px-6 text-lg font-medium text-black transition hover:bg-black hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-[#c9eeec]"
            >
              Book an appointment
            </a>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
