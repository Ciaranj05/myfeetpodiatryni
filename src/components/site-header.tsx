"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Gift, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

import { clinic, navItems } from "@/lib/content";
import { cn } from "@/lib/utils";

function BookingLink({
  className,
  children = "Book Appointment",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={clinic.bookingUrl}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "inline-flex h-12 items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-[0_14px_34px_rgba(109,184,178,0.24)] transition hover:bg-[#579f99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className,
      )}
    >
      {children}
    </a>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <a
        href="#main-content"
        className="pointer-events-none fixed left-4 top-4 z-[70] -translate-y-24 rounded-lg border border-border bg-white px-4 py-3 text-sm font-semibold text-foreground opacity-0 shadow-[0_18px_55px_rgba(38,38,38,0.14)] transition focus:pointer-events-auto focus:translate-y-0 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-50 border-b border-[#d7efed]/80 bg-[#f5fbfb]/88 shadow-[0_1px_0_rgba(109,184,178,0.06)] backdrop-blur-xl">
        <div className="mx-auto flex min-h-28 max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:px-8">
          <Link href="/" className="group relative flex h-[4.5rem] w-56 shrink-0 items-center sm:h-20 sm:w-64 lg:w-72">
            <Image
              src="/brand/myfeet-logo-color.png"
              alt="My Feet Podiatry"
              className="h-full w-full object-contain object-left"
              width={1800}
              height={565}
              sizes="(min-width: 1024px) 18rem, (min-width: 640px) 16rem, 14rem"
              priority
            />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:${clinic.phone}`}
              className="inline-flex h-12 items-center gap-3 rounded-xl border border-[#cfe9e7] bg-white/72 px-5 text-sm font-semibold text-foreground shadow-[0_12px_32px_rgba(77,85,91,0.06)] backdrop-blur transition hover:border-primary/45 hover:text-primary"
            >
              <Phone className="size-4" />
              {clinic.phone}
            </a>
            <BookingLink />
          </div>

          <button
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex size-11 items-center justify-center rounded-lg border border-border bg-white text-foreground lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {open ? (
          <div className="border-t border-border bg-background px-5 py-5 shadow-sm lg:hidden">
            <nav className="grid gap-2" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-foreground transition hover:bg-muted"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <a
                href={`tel:${clinic.phone}`}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-white text-sm font-semibold"
              >
                <Phone className="size-4" />
                Call Clinic
              </a>
              <BookingLink className="h-11" />
            </div>
          </div>
        ) : null}
      </header>
      <ChristmasVoucherBanner />

      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-border bg-white/95 p-3 shadow-[0_-18px_40px_rgba(38,38,38,0.08)] backdrop-blur lg:hidden">
        <a
          href={`tel:${clinic.phone}`}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border text-sm font-semibold text-foreground"
        >
          <Phone className="size-4" />
          Call Clinic
        </a>
        <BookingLink className="ml-2 h-11" />
      </div>
      <BackToTopButton />
    </>
  );
}

function ChristmasVoucherBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const start = Date.parse("2026-12-09T00:00:00Z");
    const end = Date.parse("2026-12-26T00:00:00Z");
    const update = () => {
      const now = Date.now();
      setVisible(now >= start && now < end);
    };
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  if (!visible) return null;

  return (
    <aside aria-label="Christmas gift vouchers" className="relative overflow-hidden border-b border-[#b89760] bg-[#681f2d] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_10%_0%,#a34849_0%,transparent_55%)]" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-center gap-3 px-5 py-4 text-center sm:flex-row sm:gap-6 sm:px-8 sm:py-5 sm:text-left">
        <div className="flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-[#d9bd85]/65 bg-white/10 text-[#f3d9a2]">
            <Gift aria-hidden="true" className="size-6" />
          </span>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f3d9a2]">Christmas at My Feet</p>
            <p className="text-lg font-semibold leading-tight sm:text-xl">Give the gift of feeling good.</p>
            <p className="mt-1 text-xs text-white/90 sm:text-sm">Digital gift vouchers, delivered by email. Valid for 12 months.</p>
          </div>
        </div>
        <a href="https://my-feet-gift-vouchers.turfymuffin1.chatgpt.site/#purchase" className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg bg-[#f3d9a2] px-6 py-2 text-sm font-semibold text-[#681f2d] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#681f2d]">
          Shop Christmas Gift Vouchers
        </a>
      </div>
    </aside>
  );
}

function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 768px)");

    const updateVisibility = () => {
      if (!mobileQuery.matches) {
        setVisible(false);
        return;
      }

      const scrollableDistance = document.documentElement.scrollHeight - window.innerHeight;
      const threshold = Math.max(scrollableDistance * 0.3, 240);
      setVisible(window.scrollY > threshold);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    mobileQuery.addEventListener("change", updateVisibility);

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
      mobileQuery.removeEventListener("change", updateVisibility);
    };
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={cn(
        "fixed bottom-24 right-4 z-50 flex size-12 items-center justify-center rounded-full border border-white/70 bg-primary text-white shadow-[0_18px_44px_rgba(77,85,91,0.18)] transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background md:hidden",
        visible ? "pointer-events-auto flex translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <ArrowUp className="size-5" aria-hidden="true" />
    </button>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-[#4d555b] pb-24 text-white lg:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <Image
            src="/brand/myfeet-logo-white.png"
            alt="My Feet Podiatry"
            className="h-auto w-[16rem] max-w-full sm:w-[18rem]"
            width={1800}
            height={565}
          />
          <p className="mt-4 max-w-md text-sm leading-7 text-white/72">
            Expert foot and lower limb care in Ballymena, helping you stay active,
            comfortable and doing the things you love.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#d7efed]">
            Visit
          </p>
          <address className="mt-4 not-italic text-sm leading-7 text-white/72">
            {clinic.address.street}
            <br />
            {clinic.address.locality}
            <br />
            {clinic.address.region}
            <br />
            {clinic.address.postalCode}
          </address>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#d7efed]">
            Book
          </p>
          <div className="mt-4 grid gap-2 text-sm text-white/72">
            <a href={`tel:${clinic.phone}`} className="hover:text-white">
              {clinic.phone}
            </a>
            <a href={`mailto:${clinic.email}`} className="hover:text-white">
              {clinic.email}
            </a>
            <a
              href={clinic.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-white hover:text-[#d7efed]"
            >
              Book online
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-white/50">
        © 2026 My Feet Podiatry. Foot health and podiatry clinic in Ballymena.
      </div>
    </footer>
  );
}
