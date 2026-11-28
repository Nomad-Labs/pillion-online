"use client";

import {
  Car,
  Users,
  Leaf,
  Shield,
  Route,
  Heart,
  Mail,
  Phone,
  MapPin,
  Clock,
} from "lucide-react";
import LaunchPopup from "@/components/LaunchPopup";
import FloatingBell from "@/components/FloatingBell";
import NotifyForm from "@/components/NotifyForm";
import { colors } from "@/lib/colors";

const facts = [
  {
    icon: Leaf,
    stat: "1.2B",
    label: "cars on the road travel with empty seats every day",
  },
  {
    icon: Users,
    stat: "76%",
    label:
      "of commuters say they would happily share a ride with someone going the same way",
  },
  {
    icon: Car,
    stat: "0",
    label:
      "cost — every Pillion ride is completely free, no money changes hands",
  },
];

const features = [
  {
    icon: Route,
    title: "Going the same way? Share the ride.",
    body: "Driving solo or with a spare seat? Post your route and let someone heading the same direction tag along — no money, just company.",
  },
  {
    icon: Heart,
    title: "Ask for a lift, get a lift.",
    body: "Travelling alone? Search for people offering a ride on your route and request a seat. It works just like asking a friend for a lift.",
  },
  {
    icon: Shield,
    title: "Safe and verified.",
    body: "Profiles, ratings, and verified phone numbers keep the community trustworthy. You choose who you ride with.",
  },
  {
    icon: Leaf,
    title: "Greener journeys.",
    body: "Fewer half-empty cars means less traffic and cleaner air. Every shared ride is a small win for the planet.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white" style={{ color: colors.ink }}>
      <LaunchPopup />
      <FloatingBell />

      {/* Nav */}
      <header
        className="sticky top-0 z-30 border-b bg-white/80 backdrop-blur-md"
        style={{ borderColor: colors.line }}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <div className="flex items-center gap-2">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl"
              style={{ backgroundColor: colors.primary }}
            >
              <Car className="h-5 w-5" style={{ color: colors.primaryInk }} />
            </div>
            <span className="text-lg font-bold" style={{ color: colors.ink }}>
              Pillion
            </span>
            <span
              className="hidden text-sm font-medium sm:inline"
              style={{ color: colors.muted }}
            >
              &mdash; free ride
            </span>
          </div>
          <a
            href="#notify-section"
            className="rounded-lg px-4 py-2 text-sm font-semibold transition-transform hover:scale-[1.03]"
            style={{
              backgroundColor: colors.primary,
              color: colors.primaryInk,
            }}
          >
            Get notified
          </a>
        </div>
      </header>

      {/* Hero */}
      <section
        className="relative overflow-hidden"
        // style={{ backgroundColor: colors.cloud }}
      >
        <div
          className="hidden sm:block absolute h-full w-full"
          style={{
            backgroundImage: `url(/bg-pc.png)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: "0.7",
          }}
        />
        <div
          className="block sm:hidden absolute h-full w-full"
          style={{
            backgroundImage: `url(/bg-mobile.png)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: "0.7",
          }}
        />
        {/* <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(70% 90% at 50% 0%, ${colors.primaryLight}99 0%, transparent 65%)`,
          }}
        /> */}

        <div className="relative mx-auto max-w-5xl px-5 py-24 sm:py-32">
          <div className="flex flex-col items-center text-center">
            <span
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold"
              style={{
                backgroundColor: colors.paper,
                color: colors.inkSoft,
                border: `1px solid ${colors.line}`,
              }}
            >
              <span
                className="h-2 w-2 animate-pulse rounded-full"
                style={{ backgroundColor: colors.accent }}
              />
              Launching soon
            </span>

            <h1
              className="mt-7 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
              style={{ color: colors.ink }}
            >
              Got an empty seat?
              <br />
              <span style={{ color: colors.primaryDark }}>
                Share the ride, free.
              </span>
            </h1>

            <p
              className="mt-7 max-w-2xl text-lg leading-relaxed sm:text-xl"
              style={{ color: colors.inkSoft }}
            >
              Pillion connects people travelling the same route. Driving alone
              or with room to spare? Offer company. Need a lift? Ask for one
              &mdash; just like asking a friend, on your phone, and always for
              free.
            </p>

            <div className="mt-10 w-full max-w-lg">
              <NotifyForm variant="inline" />
            </div>

            <div
              className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm font-medium"
              style={{ color: colors.inkSoft }}
            >
              <span className="flex items-center gap-2">
                <Shield
                  className="h-4 w-4"
                  style={{ color: colors.secondary }}
                />{" "}
                Verified riders
              </span>
              <span className="flex items-center gap-2">
                <Heart
                  className="h-4 w-4"
                  style={{ color: colors.secondary }}
                />{" "}
                100% free, always
              </span>
              <span className="flex items-center gap-2">
                <Leaf className="h-4 w-4" style={{ color: colors.secondary }} />{" "}
                Greener travel
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* How it works / details */}
      <section
        className="border-t"
        style={{ borderColor: colors.line, backgroundColor: colors.cloud }}
      >
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2
              className="text-3xl font-bold sm:text-4xl"
              style={{ color: colors.ink }}
            >
              How Pillion works
            </h2>
            <p className="mt-4 text-lg" style={{ color: colors.inkSoft }}>
              It&apos;s the simplest way to share a journey &mdash; no payments,
              no hassle, just people helping each other get where they&apos;re
              going.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl bg-white p-7 shadow-sm transition-shadow hover:shadow-md"
                style={{ border: `1px solid ${colors.line}` }}
              >
                <div
                  className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${colors.primary}15` }}
                >
                  <f.icon
                    className="h-6 w-6"
                    style={{ color: colors.primary }}
                  />
                </div>
                <h3
                  className="text-xl font-semibold"
                  style={{ color: colors.ink }}
                >
                  {f.title}
                </h3>
                <p
                  className="mt-2 leading-relaxed"
                  style={{ color: colors.inkSoft }}
                >
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facts */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className="text-3xl font-bold sm:text-4xl"
            style={{ color: colors.ink }}
          >
            Why empty seats matter
          </h2>
          <p className="mt-4 text-lg" style={{ color: colors.inkSoft }}>
            A few numbers that show why sharing the ride just makes sense.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {facts.map((fact) => (
            <div
              key={fact.stat}
              className="rounded-2xl p-8 text-center"
              style={{
                backgroundColor: colors.cloud,
                border: `1px solid ${colors.line}`,
              }}
            >
              <div
                className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full"
                style={{ backgroundColor: `${colors.secondary}18` }}
              >
                <fact.icon
                  className="h-7 w-7"
                  style={{ color: colors.secondaryDark }}
                />
              </div>
              <div
                className="text-4xl font-extrabold"
                style={{ color: colors.primary }}
              >
                {fact.stat}
              </div>
              <p
                className="mt-3 text-sm leading-relaxed"
                style={{ color: colors.inkSoft }}
              >
                {fact.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA / notify section */}
      <section
        id="notify-section"
        className="relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${colors.primaryDark} 0%, ${colors.primary} 100%)`,
        }}
      >
        <div
          className="relative mx-auto max-w-3xl px-5 py-20 text-center"
          style={{ color: colors.primaryInk }}
        >
          <h2 className="text-3xl font-bold sm:text-4xl">
            Get notified at launch
          </h2>
          <p
            className="mx-auto mt-4 max-w-xl text-lg"
            style={{ color: `${colors.primaryInk}cc` }}
          >
            Pillion is almost here. Drop your email below and we&apos;ll ping
            you the moment the app goes live.
          </p>
          <div className="mx-auto mt-8 max-w-md">
            <NotifyForm variant="card" />
          </div>
          <p
            className="mt-4 text-sm"
            style={{ color: `${colors.primaryInk}aa` }}
          >
            Join the waitlist &mdash; one email on launch day, nothing more.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: colors.ink }} className="text-white">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-xl"
                  style={{ backgroundColor: colors.primary }}
                >
                  <Car
                    className="h-5 w-5"
                    style={{ color: colors.primaryInk }}
                  />
                </div>
                <span className="text-lg font-bold">Pillion</span>
              </div>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/60">
                Free rides for people going the same way. Share a seat, save a
                journey, and travel together.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">
                Contact
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-white/60">
                <li className="flex items-center gap-2.5">
                  <Mail
                    className="h-4 w-4"
                    style={{ color: colors.primaryLight }}
                  />
                  <a
                    href="mailto:nomadxlabs@gmail.com"
                    className="hover:text-white"
                  >
                    nomadxlabs@gmail.com
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4"
                    style={{ color: colors.primaryLight }}
                  />
                  <a href="tel:+919137968731" className="hover:text-white">
                    +91 9137968731
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">
                Location
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-white/60">
                <li className="flex items-center gap-2.5">
                  <MapPin
                    className="h-4 w-4"
                    style={{ color: colors.primaryLight }}
                  />
                  <span>Mumbai, India</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock
                    className="h-4 w-4"
                    style={{ color: colors.primaryLight }}
                  />
                  <span>Mon &ndash; Fri, 10am &ndash; 7pm</span>
                </li>
              </ul>
            </div>

            {/* <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">
                Company
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-white/60">
                <li>
                  <a href="#notify-section" className="hover:text-white">
                    Get the app
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:hello@pillion.app"
                    className="hover:text-white"
                  >
                    Partnerships
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:hello@pillion.app"
                    className="hover:text-white"
                  >
                    Press
                  </a>
                </li>
              </ul>
            </div> */}
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row">
            <p>
              &copy; {new Date().getFullYear()} Pillion. All rights reserved.
            </p>
            <p>Made for people who believe in sharing the journey.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
