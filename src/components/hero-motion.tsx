"use client";

import { CalendarCheck, MapPin, Phone, ShieldCheck } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { clinic } from "@/lib/content";

const heroEase = [0.25, 0.1, 0.25, 1] as const;

export function HeroMotion() {
  const reduceMotion = useReducedMotion();

  const heroInitial = reduceMotion ? false : { opacity: 0 };
  const fadeUpInitial = reduceMotion ? false : { opacity: 0, y: 14 };
  const visualInitial = reduceMotion ? false : { opacity: 0, scale: 1.02 };

  const trustPoints = [
    { icon: CalendarCheck, label: "Established local clinic", value: "Caring for Ballymena since 2010" },
    { icon: ShieldCheck, label: "Registered podiatry care", value: "HCPC registered and Royal College of Podiatry" },
    { icon: MapPin, label: "Easy to find", value: "31 Greenvale Street, Ballymena" },
  ];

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

      <div className="relative z-10 mx-auto grid w-full max-w-[82rem] items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <div className="max-w-[45rem] text-left">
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
            className="mt-6 max-w-[42rem] font-heading text-[clamp(2.45rem,5.2vw,4.6rem)] font-semibold leading-[1.05] text-black"
          >
            Helping you move comfortably and feel confident on your feet.
          </motion.h1>

          <motion.p
            initial={fadeUpInitial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, ease: heroEase, delay: reduceMotion ? 0 : 0.68 }}
            className="mt-7 max-w-[40rem] text-lg leading-8 text-[#253135] sm:text-xl sm:leading-9"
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

        <motion.div
          initial={visualInitial}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.85, ease: heroEase, delay: reduceMotion ? 0 : 0.34 }}
          className="rounded-[1.6rem] border border-white/72 bg-white/56 p-5 shadow-[0_24px_80px_rgba(77,85,91,0.14)] backdrop-blur-xl sm:p-7"
        >
          <p className="text-xs font-bold uppercase tracking-[0.26em] text-primary">Why patients choose My Feet</p>
          <div className="mt-6 space-y-4">
            {trustPoints.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="grid grid-cols-[2.75rem_1fr] gap-4 rounded-xl border border-white/72 bg-white/52 p-4"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-heading text-xl font-semibold leading-tight text-black">{item.label}</span>
                    <span className="mt-1 block text-sm leading-6 text-muted-foreground">{item.value}</span>
                  </span>
                </div>
              );
            })}
          </div>
          <p className="mt-6 border-t border-border pt-5 text-sm leading-7 text-muted-foreground">
            Appointments are available through online booking, or you can call the Ballymena clinic if you would like to
            speak to the team first.
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}
