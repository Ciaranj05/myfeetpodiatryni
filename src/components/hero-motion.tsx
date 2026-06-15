"use client";

import Image from "next/image";
import { CalendarCheck, Phone } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { clinic, imageLibrary } from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroMotion() {
  const reduceMotion = useReducedMotion();

  const itemInitial = reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 };
  const cardInitial = reduceMotion
    ? { opacity: 1, y: 0, scale: 1, clipPath: "inset(0% 0% 0% 0% round 0.5rem)" }
    : { opacity: 0, y: 30, scale: 0.985, clipPath: "inset(10% 8% 10% 8% round 0.5rem)" };
  const imageInitial = reduceMotion ? { scale: 1 } : { scale: 1.06 };

  return (
    <section className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden border-b border-border bg-[#c9eeec] px-5 py-16 sm:px-8 lg:py-20">
      <div className="myfeet-motion-graphic" aria-hidden="true">
        <span className="myfeet-motion-graphic__wash" />
        <span className="myfeet-motion-graphic__streaks" />
        <span className="myfeet-motion-graphic__veil" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: reduceMotion
                ? { staggerChildren: 0 }
                : { staggerChildren: 0.14, delayChildren: 0.08 },
            },
          }}
          className="flex flex-col items-center text-center lg:items-start lg:text-left"
        >
          <motion.div
            variants={{
              hidden: itemInitial,
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: reduceMotion ? 0 : 0.72, ease }}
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
            variants={{
              hidden: itemInitial,
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: reduceMotion ? 0 : 0.78, ease }}
            className="font-heading text-[clamp(3.45rem,9vw,7.4rem)] font-bold leading-[1.02] tracking-[-0.04em] text-black"
          >
            Foot Pain holding
            <br />
            you Back?
          </motion.h1>

          <motion.p
            variants={{
              hidden: itemInitial,
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: reduceMotion ? 0 : 0.78, ease }}
            className="mt-10 max-w-5xl font-heading text-[clamp(2.55rem,6.7vw,5.8rem)] font-normal leading-[1.08] tracking-[-0.045em] text-black"
          >
            Helping you move comfortably, stay active and enjoy life with healthy feet.
          </motion.p>

          <motion.div
            variants={{
              hidden: itemInitial,
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: reduceMotion ? 0 : 0.72, ease }}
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
        </motion.div>

        <motion.div
          initial={cardInitial}
          animate={{ opacity: 1, y: 0, scale: 1, clipPath: "inset(0% 0% 0% 0% round 0.5rem)" }}
          transition={{ duration: reduceMotion ? 0 : 0.95, ease, delay: reduceMotion ? 0 : 0.52 }}
          className="relative mx-auto w-full max-w-[34rem] overflow-hidden rounded-lg border border-white/70 bg-white/70 p-3 shadow-[0_30px_90px_rgba(77,85,91,0.18)] backdrop-blur lg:mx-0 lg:justify-self-end"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-[#d7efed]">
            <motion.div
              initial={imageInitial}
              animate={{ scale: 1 }}
              transition={{ duration: reduceMotion ? 0 : 1.45, ease, delay: reduceMotion ? 0 : 0.58 }}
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
    </section>
  );
}
