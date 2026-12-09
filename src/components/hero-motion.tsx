"use client";

import { Gift, Phone } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

import { clinic } from "@/lib/content";

const heroEase = [0.25, 0.1, 0.25, 1] as const;

export function HeroMotion() {
  const reduceMotion = useReducedMotion();
  const [snowPaused, setSnowPaused] = useState(false);
  const [christmas, setChristmas] = useState(false);
  useEffect(() => {
    const update = () => setChristmas(Date.now() >= Date.parse("2026-12-09T00:00:00Z") && Date.now() < Date.parse("2026-12-31T00:00:00Z"));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const heroInitial = reduceMotion ? false : { opacity: 0 };
  const fadeUpInitial = reduceMotion ? false : { opacity: 0, y: 14 };
  const visualInitial = reduceMotion ? false : { opacity: 0, scale: 1.02 };

  return (
    <>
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
          0% { transform: translate3d(0, -4vh, 0); }
          33% { transform: translate3d(18px, 34vh, 0); }
          66% { transform: translate3d(-12px, 72vh, 0); }
          100% { transform: translate3d(30px, max(110vh, 50rem), 0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .myfeet-christmas-snowflake { animation: none !important; }
          .myfeet-christmas-snow, .myfeet-christmas-snow-toggle { display: none; }
        }
      `}</style>
      {christmas && !reduceMotion && (
        <div className="myfeet-christmas-snow pointer-events-none absolute inset-0 z-[6] overflow-hidden" aria-hidden="true">
          {Array.from({ length: 96 }, (_, index) => {
            const size = 3 + (index % 7) * 1.4;
            const position = (index * 37.71) % 100;
            const foreground = index % 7 === 0;
            const duration = 13 + (index % 10);
            return (
              <span
                key={index}
                className="myfeet-christmas-snowflake absolute top-0 rounded-full bg-white"
                style={{
                  left: `${index % 3 === 0 ? position : position < 50 ? position * 0.65 : 100 - (100 - position) * 0.65}%`,
                  width: size,
                  height: size,
                  opacity: 0.72 + (index % 5) * 0.07,
                  boxShadow: foreground ? "0 0 5px rgba(255,255,255,0.65)" : "0 0 2px rgba(72,119,120,0.24)",
                  animation: `myfeet-christmas-snowfall ${duration}s linear -${(index * 1.73) % duration}s infinite`,
                  animationPlayState: snowPaused ? "paused" : "running",
                  filter: foreground ? "blur(1.1px)" : undefined,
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
            className="mt-11 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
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
            <a
              href="https://my-feet-gift-vouchers.turfymuffin1.chatgpt.site/#purchase"
              className={`inline-flex h-14 items-center justify-center gap-2 rounded-lg px-7 text-base font-semibold text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${christmas ? "bg-[#842b3b] hover:bg-[#681f2d]" : "bg-primary hover:bg-[#5aa8a2]"}`}
            >
              <Gift className={`size-5 ${christmas ? "text-[#f3d9a2]" : "text-white"}`} aria-hidden="true" />
              {christmas ? "Christmas Gift Vouchers" : "Gift Vouchers"}
            </a>
          </motion.div>
        </div>
      </div>
      {christmas && !reduceMotion && (
        <button
          type="button"
          className="myfeet-christmas-snow-toggle absolute bottom-4 right-5 z-20 rounded-md bg-white/80 px-3 py-2 text-xs font-medium text-[#263033] focus-visible:outline-2 focus-visible:outline-offset-2"
          onClick={() => setSnowPaused((paused) => !paused)}
        >
          {snowPaused ? "Resume snow" : "Pause snow"}
        </button>
      )}
    </motion.section>
    {christmas && (
      <section aria-labelledby="christmas-greeting" className="border-b border-[#d9bd85]/45 bg-[#faf7f0] px-5 py-10 text-center sm:px-8 sm:py-12">
        <div className="mx-auto max-w-2xl">
          <span aria-hidden="true" className="text-xl text-[#a18554]">✧</span>
          <h2 id="christmas-greeting" className="mt-2 font-heading text-3xl font-medium text-[#681f2d] sm:text-4xl">Merry Christmas</h2>
          <p className="mt-4 text-base leading-7 text-[#4d5559]">Wishing all our wonderful patients a Merry Christmas and a happy, healthy New Year.</p>
          <p className="mt-5 font-heading text-lg italic text-[#681f2d]">Maria, Molly, Victoria, Christie &amp; Riona</p>
          <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#82776a]">With love from the My Feet Team</p>
        </div>
      </section>
    )}
    </>
  );
}
