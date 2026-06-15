"use client";

import Image from "next/image";
import { CalendarCheck, Phone } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { clinic, imageLibrary } from "@/lib/content";

const heroEase = [0.16, 1, 0.3, 1] as const;

export function HeroMotion() {
  const reduceMotion = useReducedMotion();

  const heroInitial = reduceMotion ? false : { opacity: 0 };
  const fadeUpInitial = reduceMotion ? false : { opacity: 0, y: 24 };
  const visualInitial = reduceMotion ? false : { opacity: 0, scale: 1.04 };
  const imageInitial = reduceMotion ? false : { scale: 1.06 };

  return (
    <motion.section
      initial={heroInitial}
      animate={{ opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.6, ease: "easeOut" }}
      className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden border-b border-border bg-[#c9eeec] px-5 py-16 sm:px-8 lg:py-20"
    >
      <div className="myfeet-motion-graphic" aria-hidden="true">
        <span className="myfeet-motion-graphic__wash" />
        <span className="myfeet-motion-graphic__streaks" />
        <span className="myfeet-motion-graphic__veil" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.55, ease: heroEase, delay: reduceMotion ? 0 : 0.08 }}
          >
            <Image
              src="/brand/myfeet-logo-color.svg"
              alt="My Feet Podiatry"
              width={195}
              height={60}
              priority
              className="mb-14 h-20 w-auto rounded-sm bg-white/88 px-4 py-3 shadow-[0_18px_50px_rgba(77,85,91,0.08)] lg:mb-16"
            />
          </motion.div>

          <motion.h1
            initial={fadeUpInitial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.8, ease: heroEase, delay: reduceMotion ? 0 : 0.2 }}
            className="font-heading text-[clamp(3.45rem,9vw,7.4rem)] font-bold leading-[1.02] tracking-[-0.04em] text-black"
          >
            Foot Pain holding
            <br />
            you Back?
          </motion.h1>

          <motion.p
            initial={fadeUpInitial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.8, ease: heroEase, delay: reduceMotion ? 0 : 0.45 }}
            className="mt-10 max-w-5xl font-heading text-[clamp(2.55rem,6.7vw,5.8rem)] font-normal leading-[1.08] tracking-[-0.045em] text-black"
          >
            Helping you move comfortably, stay active and enjoy life with healthy feet.
          </motion.p>

          <motion.div
            initial={fadeUpInitial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.6, ease: heroEase, delay: reduceMotion ? 0 : 0.7 }}
            className="mt-14 flex w-full max-w-2xl flex-col gap-3 sm:flex-row lg:max-w-xl"
          >
            <a
              href={clinic.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-16 flex-1 items-center justify-center gap-2 rounded-[1.35rem] border-2 border-black bg-transparent px-6 text-lg font-medium text-black transition hover:bg-black hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-[#c9eeec] sm:text-xl"
            >
              <CalendarCheck className="size-5" />
              Book an appointment
            </a>
            <a
              href={`tel:${clinic.phone}`}
              className="inline-flex h-16 flex-1 items-center justify-center gap-2 rounded-[1.35rem] border border-black/20 bg-white/72 px-6 text-lg font-semibold text-black shadow-[0_18px_50px_rgba(77,85,91,0.08)] backdrop-blur transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-[#c9eeec] sm:text-xl"
            >
              <Phone className="size-5" />
              Call clinic
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={visualInitial}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 1, ease: heroEase, delay: reduceMotion ? 0 : 0.3 }}
          className="relative mx-auto w-full max-w-[34rem] overflow-hidden rounded-lg border border-white/70 bg-white/70 p-3 shadow-[0_30px_90px_rgba(77,85,91,0.18)] backdrop-blur lg:mx-0 lg:justify-self-end"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-[#d7efed]">
            <motion.div
              initial={imageInitial}
              animate={{ scale: 1 }}
              transition={{ duration: reduceMotion ? 0 : 1.15, ease: heroEase, delay: reduceMotion ? 0 : 0.3 }}
              className="absolute inset-0"
            >
              <Image
                src={imageLibrary.hero}
                alt="Comfortable movement and active living supported by podiatry care"
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 38vw, 92vw"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/22 via-transparent to-white/10" />
            <div className="absolute bottom-4 left-4 right-4 rounded-md bg-white/86 p-4 shadow-[0_18px_55px_rgba(38,38,38,0.12)] backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Ballymena clinic
              </p>
              <p className="mt-2 font-heading text-2xl leading-tight text-black">
                Expert care for comfortable movement.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
