"use client";

import { Phone } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

import { clinic } from "@/lib/content";

const heroEase = [0.25, 0.1, 0.25, 1] as const;

export function HeroMotion() {
  const reduceMotion = useReducedMotion();
  const [snowPaused, setSnowPaused] = useState(false);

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

      <style>{`
        @keyframes myfeet-christmas-snowfall {
          from { transform: translate3d(0, -4vh, 0); }
          to { transform: translate3d(32px, max(110vh, 50rem), 0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .myfeet-christmas-snowflake { animation: none !important; }
          .myfeet-christmas-snow, .myfeet-christmas-snow-toggle { display: none; }
        }
      `}</style>
      {!reduceMotion && (
        <div className="myfeet-christmas-snow pointer-events-none absolute inset-0 z-[6] overflow-hidden" aria-hidden="true">
          {Array.from({ length: 52 }, (_, index) => {
            const size = 2 + (index % 5) * 1.2;
            const duration = 11 + (index % 9);
            return (
              <span
                key={index}
                className="myfeet-christmas-snowflake absolute top-0 rounded-full bg-white"
                style={{
                  left: `${(index * 37.71) % 100}%`,
                  width: size,
                  height: size,
                  opacity: 0.45 + (index % 5) * 0.11,
                  animation: `myfeet-christmas-snowfall ${duration}s linear -${(index * 1.73) % duration}s infinite`,
                  animationPlayState: snowPaused ? "paused" : "running",
                  filter: index % 4 === 0 ? "blur(0.7px)" : undefined,
                }}
              />
            );
          })}
        </div>
      )}

      <div className="relative z-10 mx-auto flex w-full max-w-[70rem] items-center">
        <div className="max-w-[50rem] text-left">
          <motion.p
            initial={fadeUpInitial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, ease: heroEase, delay: reduceMotion ? 0 : 0.42 }}
            className="text-xs font-semibold uppercase tracking-[0.22em] text-primary"
          >
            Foot health & podiatry care in Ballymena
          </motion.p>

          <motion.h1
            initial={fadeUpInitial}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, ease: heroEase, delay: reduceMotion ? 0 : 0.54 }}
            className="mt-7 max-w-[48rem] font-heading text-[clamp(2.25rem,4.45vw,4.05rem)] font-medium leading-[1.12] text-[#263033]"
          >
            <span className="inline-block"><span className="relative">H<svg aria-hidden="true" focusable="false" viewBox="0 0 84 60" className="pointer-events-none absolute -left-[0.21em] -top-[0.42em] h-[0.65em] w-[0.91em] -rotate-12 overflow-visible" fill="none">
              <path d="M12 43C17 23 26 5 42 5C57 5 62 20 75 24L64 33C57 28 53 24 50 22L53 44Z" fill="#c52736" />
              <path d="M20 40C25 22 31 13 42 9C34 20 37 31 35 43Z" fill="#e64d56" />
              <rect x="8" y="38" width="49" height="13" rx="6.5" fill="#fff" stroke="#e4e7e7" strokeWidth="1" />
              <circle cx="75" cy="27" r="8" fill="#fff" stroke="#e4e7e7" strokeWidth="1" />
            </svg></span>elping</span> you move comfortably and feel confident on your feet.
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
      {!reduceMotion && (
        <button
          type="button"
          className="myfeet-christmas-snow-toggle absolute bottom-4 right-5 z-20 rounded-md bg-white/80 px-3 py-2 text-xs font-medium text-[#263033] focus-visible:outline-2 focus-visible:outline-offset-2"
          onClick={() => setSnowPaused((paused) => !paused)}
        >
          {snowPaused ? "Resume snow" : "Pause snow"}
        </button>
      )}
    </motion.section>
  );
}
