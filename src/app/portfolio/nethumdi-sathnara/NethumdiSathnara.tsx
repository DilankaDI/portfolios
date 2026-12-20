// NethumdiSathnara.tsx
"use client";

import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  CalendarDays,
  Check,
  ChevronRight,
  Clock,
  Flame,
  Globe2,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";

const experience = [
  {
    year: "Current",
    role: "Assistant Chef",
    company: "North Pond, Canada",
    description:
      "Preparing and cooking food according to restaurant requirements and standards. Performing daily food preparation, maintaining workstation cleanliness and organization, assisting with smooth service-hour operations, collaborating with kitchen team members, and following proper food handling and hygiene practices.",
    current: true,
  },
  {
    year: "May 30, 2025 - Sep 17, 2025",
    role: "Trainee Chef",
    company: "Cinnamon Grand, Sri Lanka",
    description:
      "Gained practical experience in a professional hotel kitchen environment. Assisted with food preparation and cooking activities, learned professional kitchen procedures and organization, and developed foundational culinary and teamwork skills.",
  },
];

const expertise = [
  {
    icon: UtensilsCrossed,
    title: "Food Preparation & Cooking",
    description:
      "Skilled in daily prep, cooking, and executing dishes accurately to restaurant standards.",
  },
  {
    icon: Globe2,
    title: "Canadian & Western Cuisine",
    description:
      "Familiar with Canadian and Western culinary techniques, flavors, and plating expectations.",
  },
  {
    icon: ShieldCheck,
    title: "Food Handling & Sanitation",
    description:
      "Strict adherence to kitchen cleaning, sanitation, and safe food handling practices.",
  },
  {
    icon: Sparkles,
    title: "Kitchen Organization",
    description:
      "Maintaining clean, orderly workstations and efficient prep workflows during service.",
  },
  {
    icon: Clock,
    title: "Time Management",
    description:
      "Reliable execution and strong attention to detail in fast-paced kitchen environments.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Working seamlessly alongside kitchen staff to keep service hours running smoothly.",
  },
];

const education = [
  {
    year: "Certification",
    title: "Culinary Professional Certificate",
    institution: "Cinnamon Hospitality Academy",
    icon: Award,
  },
  {
    year: "2023",
    title: "Secondary Plus A1 (16+)",
    institution: "British Council",
    icon: Languages,
  },
  {
    year: "2022",
    title: "GCE Ordinary Level (O/L)",
    institution: "Gurukula M.M.V, Sri Lanka",
    icon: GraduationCap,
  },
];

const languages = [
  {
    name: "Sinhala",
    level: "Native",
    width: "100%",
  },
  {
    name: "English",
    level: "Advanced",
    width: "90%",
  },
];

export default function NethumdiSathnara() {
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 70%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f5f0] text-[#1b1b19]">
      {/* =========================================================
          NAVIGATION
      ========================================================== */}

      <nav className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto max-w-7xl px-5 pt-4 sm:px-8">
          <div className="flex items-center justify-between rounded-full border border-black/10 bg-[#f7f5f0]/85 px-4 py-3 shadow-sm backdrop-blur-xl sm:px-6">
            <a
              href="#top"
              className="font-display text-sm font-semibold tracking-tight"
            >
              NS<span className="text-[#9a7650]">.</span>
            </a>

            <div className="hidden items-center gap-7 text-xs font-medium text-black/60 md:flex">
              <a
                href="#about"
                className="transition-colors hover:text-[#9a7650]"
              >
                About
              </a>
              <a
                href="#journey"
                className="transition-colors hover:text-[#9a7650]"
              >
                Journey
              </a>
              <a
                href="#expertise"
                className="transition-colors hover:text-[#9a7650]"
              >
                Skills
              </a>
              <a
                href="#education"
                className="transition-colors hover:text-[#9a7650]"
              >
                Education
              </a>
              <a
                href="#contact"
                className="transition-colors hover:text-[#9a7650]"
              >
                Contact
              </a>
            </div>

            <a
              href="#contact"
              className="rounded-full bg-[#1b1b19] px-4 py-2 text-xs font-medium text-white transition-transform hover:scale-[1.03]"
            >
              Let&apos;s Connect
            </a>
          </div>
        </div>
      </nav>

      {/* =========================================================
          HERO
      ========================================================== */}

      <section
        id="top"
        className="relative px-5 pb-20 pt-32 sm:px-8 lg:pb-28 lg:pt-40"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            {/* LEFT */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex items-center gap-3"
              >
                <span className="h-px w-8 bg-[#9a7650]" />

                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9a7650]">
                  Culinary Professional
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="mt-6 max-w-3xl font-display text-[clamp(3.3rem,8vw,7.2rem)] font-medium leading-[0.9] tracking-[-0.055em]"
              >
                Nethumdi
                <br />
                <span className="text-[#9a7650]">Sathnara</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="mt-7"
              >
                <p className="text-lg font-medium sm:text-xl">
                  Assistant Chef
                  <span className="mx-2 text-[#9a7650]">|</span>
                  Culinary Professional
                </p>

                <p className="mt-4 max-w-xl text-sm leading-7 text-black/60 sm:text-[15px]">
                  Motivated and dedicated Assistant Chef with hands-on kitchen experience
                  in Canada and Sri Lanka, skilled in food preparation, kitchen
                  organization, and Canadian &amp; Western cuisine.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <a
                  href="#journey"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#1b1b19] px-5 py-3 text-xs font-medium text-white transition-transform hover:scale-[1.03]"
                >
                  Explore My Journey
                  <ArrowDown
                    size={14}
                    className="transition-transform group-hover:translate-y-0.5"
                  />
                </a>

                <a
                  href="mailto:sathnaranethundi10@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full border border-black/15 px-5 py-3 text-xs font-medium transition-colors hover:border-[#9a7650] hover:text-[#9a7650]"
                >
                  <Mail size={14} />
                  Get in Touch
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.55 }}
                className="mt-10 flex items-center gap-2 text-xs text-black/45"
              >
                <MapPin size={13} />
                St. John&apos;s, Newfoundland and Labrador, Canada
              </motion.div>
            </div>

            {/* RIGHT IMAGE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="relative mx-auto w-full max-w-135 lg:ml-auto"
            >
              <div className="relative aspect-4/5 overflow-hidden rounded-4xl bg-[#ded8ce] sm:rounded-[2.5rem]">
                <Image
                  src="/images/nethumdi-sathnara/nethumdi-sathnara.jpeg"
                  alt="Nethumdi Sathnara"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 540px"
                  className="object-cover object-center"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent" />

                <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7">
                  <div className="rounded-2xl border border-white/20 bg-black/20 p-4 text-white backdrop-blur-md">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/60">
                      Current Position
                    </p>

                    <p className="mt-1 text-sm font-medium">
                      Assistant Chef — North Pond, Canada
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-black/10 bg-[#f7f5f0] p-4 shadow-xl sm:block sm:-left-7"
              >
                <UtensilsCrossed size={20} className="text-[#9a7650]" />

                <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-black/40">
                  Specialty
                </p>

                <p className="mt-0.5 text-sm font-semibold">
                  Canadian &amp; Western
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          INTRO / ABOUT
      ========================================================== */}

      <section
        id="about"
        className="border-y border-black/10 bg-[#1b1b19] px-5 py-20 text-[#f7f5f0] sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.35fr_1fr] lg:gap-20">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#b89469]">
                Professional Summary
              </p>
            </div>

            <div>
              <p className="max-w-5xl font-display text-3xl font-medium leading-[1.2] tracking-tight sm:text-4xl lg:text-5xl">
                Driven by a strong work ethic, attention to detail, and a
                genuine passion for{" "}
                <span className="text-[#b89469]">culinary excellence.</span>
              </p>

              <p className="mt-8 max-w-2xl text-sm leading-7 text-white/55">
                Motivated and dedicated Assistant Chef with hands-on experience in
                professional kitchen environments in Canada and Sri Lanka.
                Skilled in food preparation, cooking, kitchen organization, and
                maintaining a clean working environment. Familiar with Canadian
                and Western cuisine, with the ability to work effectively in
                fast-paced kitchen environments as a reliable team player.
              </p>

              <div className="mt-10 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
                <div>
                  <p className="font-display text-3xl text-[#b89469]">2</p>
                  <p className="mt-1 text-xs text-white/40">
                    Countries (Canada &amp; Sri Lanka)
                  </p>
                </div>

                <div>
                  <p className="font-display text-3xl text-[#b89469]">10</p>
                  <p className="mt-1 text-xs text-white/40">
                    Core Culinary Skills
                  </p>
                </div>

                <div>
                  <p className="font-display text-3xl text-[#b89469]">2</p>
                  <p className="mt-1 text-xs text-white/40">
                    Languages Spoken
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CAREER JOURNEY
      ========================================================== */}

      <section
        id="journey"
        ref={timelineRef}
        className="relative px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 grid gap-6 lg:grid-cols-[0.35fr_1fr] lg:gap-20">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9a7650]">
                Professional Experience
              </p>
            </div>

            <div>
              <h2 className="max-w-3xl font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
                Hands-on experience across{" "}
                <span className="text-[#9a7650]">international kitchens.</span>
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-black/55">
                From foundational hotel kitchen training in Sri Lanka to
                restaurant service in Canada, every role has sharpened my
                discipline, speed, and culinary craft.
              </p>
            </div>
          </div>

          <div className="relative ml-1 sm:ml-4">
            {/* Background line */}
            <div className="absolute bottom-0 left-1.75 top-0 w-px bg-black/10" />

            {/* Animated line */}
            <motion.div
              style={{ scaleY }}
              className="absolute left-1.75 top-0 h-full w-px origin-top bg-[#9a7650]"
            />

            <div className="space-y-12 sm:space-y-14">
              {experience.map((item, index) => (
                <motion.article
                  key={`${item.company}-${item.role}`}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.03,
                  }}
                  className="relative pl-9 sm:pl-14"
                >
                  <div
                    className={`absolute left-0 top-1.5 h-3.75 w-3.75 rounded-full border-4 border-[#f7f5f0] ${
                      item.current
                        ? "bg-[#9a7650] ring-4 ring-[#9a7650]/15"
                        : "bg-[#1b1b19]"
                    }`}
                  />

                  <div className="grid gap-3 lg:grid-cols-[200px_1fr] lg:gap-10">
                    <div>
                      <p className="flex items-center gap-2 text-xs font-semibold text-[#9a7650]">
                        <CalendarDays size={13} />
                        {item.year}
                      </p>

                      {item.current && (
                        <span className="mt-2 inline-flex rounded-full bg-[#9a7650]/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#9a7650]">
                          Current Role
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                        {item.role}
                      </h3>

                      <p className="mt-1 text-sm font-medium text-[#9a7650]">
                        {item.company}
                      </p>

                      <p className="mt-4 max-w-2xl text-sm leading-7 text-black/55">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          EXPERTISE / SKILLS
      ========================================================== */}

      <section
        id="expertise"
        className="bg-[#e9e4db] px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.35fr_1fr] lg:gap-20">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9a7650]">
                Culinary &amp; Professional Skills
              </p>
            </div>

            <div>
              <h2 className="max-w-3xl font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
                Precision, hygiene, and consistency on{" "}
                <span className="text-[#9a7650]">every station.</span>
              </h2>

              <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-3">
                {expertise.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{
                        duration: 0.45,
                        delay: index * 0.04,
                      }}
                      whileHover={{ y: -3 }}
                      className="group bg-[#f7f5f0] p-6 sm:p-7"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 transition-colors group-hover:border-[#9a7650] group-hover:text-[#9a7650]">
                          <Icon size={18} strokeWidth={1.5} />
                        </div>

                        <ArrowUpRight
                          size={16}
                          className="text-black/20 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#9a7650]"
                        />
                      </div>

                      <h3 className="mt-8 font-display text-lg font-semibold">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-xs leading-6 text-black/50">
                        {item.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CULINARY VISUAL
      ========================================================== */}

      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-4xl bg-[#292824] sm:rounded-[2.5rem]">
            <div className="grid min-h-125 lg:grid-cols-[1fr_0.9fr]">
              <div className="relative min-h-87.5 lg:min-h-full">
                <Image
                  src="/images/nethumdi-sathnara/kitchen.jpg"
                  alt="Professional culinary kitchen"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 540px"
                  className="object-cover object-center"
                />

                <div className="absolute inset-0 bg-black/20" />
              </div>

              <div className="flex items-center p-8 text-white sm:p-12 lg:p-16">
                <div className="max-w-xl">
                  <Flame
                    size={24}
                    strokeWidth={1.5}
                    className="text-[#c19a6b]"
                  />

                  <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#c19a6b]">
                    Kitchen Philosophy
                  </p>

                  <h2 className="mt-4 font-display text-3xl font-medium leading-tight sm:text-4xl">
                    Great food begins with discipline, cleanliness, and respect
                    for every ingredient.
                  </h2>

                  <p className="mt-6 text-sm leading-7 text-white/50">
                    Thriving in fast-paced kitchens requires calm focus, strong
                    communication with the team, and unwavering attention to
                    food safety and presentation standards.
                  </p>

                  <div className="mt-8 flex items-center gap-3 text-xs text-white/50">
                    <span className="h-px w-8 bg-[#c19a6b]" />
                    Craft with consistency
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          EDUCATION
      ========================================================== */}

      <section
        id="education"
        className="border-t border-black/10 px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.35fr_1fr] lg:gap-20">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9a7650]">
                Education &amp; Training
              </p>
            </div>

            <div>
              <h2 className="max-w-3xl font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
                Always learning.
              </h2>

              <div className="mt-12 space-y-3">
                {education.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={`${item.title}-${item.year}`}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.04,
                      }}
                      className="group flex flex-col gap-5 rounded-2xl border border-black/10 bg-[#f7f5f0] p-5 transition-colors hover:border-[#9a7650]/40 sm:flex-row sm:items-center sm:p-6"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e9e4db] text-[#9a7650]">
                        <Icon size={19} strokeWidth={1.5} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#9a7650]">
                          {item.year}
                        </p>

                        <h3 className="mt-1 font-display text-base font-semibold">
                          {item.title}
                        </h3>

                        <p className="mt-1 text-xs text-black/45">
                          {item.institution}
                        </p>
                      </div>

                      <ChevronRight
                        size={18}
                        className="hidden text-black/20 transition-transform group-hover:translate-x-1 group-hover:text-[#9a7650] sm:block"
                      />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          LANGUAGES
      ========================================================== */}

      <section className="bg-[#1b1b19] px-5 py-20 text-white sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.35fr_1fr] lg:gap-20">
            <div>
              <div className="flex items-center gap-3">
                <Globe2 size={17} className="text-[#b89469]" />

                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#b89469]">
                  Languages
                </p>
              </div>
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              {languages.map((language, index) => (
                <motion.div
                  key={language.name}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                  }}
                >
                  <div className="flex items-end justify-between">
                    <p className="font-display text-xl font-medium">
                      {language.name}
                    </p>

                    <p className="text-[10px] uppercase tracking-[0.12em] text-white/35">
                      {language.level}
                    </p>
                  </div>

                  <div className="mt-4 h-px bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: language.width }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1,
                        delay: 0.2 + index * 0.1,
                        ease: "easeOut",
                      }}
                      className="h-px bg-[#b89469]"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CONTACT
      ========================================================== */}

      <section
        id="contact"
        className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
      >
        <div className="absolute left-1/2 top-0 h-125 w-125 -translate-x-1/2 rounded-full bg-[#9a7650]/10 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9a7650]">
            Let&apos;s Connect
          </p>

          <h2 className="mx-auto mt-5 max-w-4xl font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Looking forward to the next{" "}
            <span className="text-[#9a7650]">opportunity.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-black/50">
            For culinary opportunities, professional connections, or references
            (available upon request), feel free to get in touch.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a
              href="mailto:sathnaranethundi10@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-[#1b1b19] px-6 py-3.5 text-xs font-medium text-white transition-transform hover:scale-[1.03]"
            >
              <Mail size={14} />
              sathnaranethundi10@gmail.com
            </a>

            <a
              href="tel:+17096996446"
              className="inline-flex items-center gap-2 rounded-full border border-black/15 px-6 py-3.5 text-xs font-medium transition-colors hover:border-[#9a7650] hover:text-[#9a7650]"
            >
              <Phone size={14} />
              +1 (709) 699-6446
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
