"use client";

import { useRef } from "react";
import Container from "@/components/Container";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Code2,
  Database,
  Globe,
  Layers3,
  Monitor,
  Palette,
  Search,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
  technologies: string[];
  span: string; // bento column span on large screens
};

const services: Service[] = [
  {
    title: "Full Stack Development",
    description:
      "End-to-end web applications, from intuitive frontends to scalable backend systems. I build complete digital solutions tailored to your business needs.",
    icon: Code2,
    features: [
      "Frontend Development",
      "Backend & API Development",
      "Database Integration",
      "Authentication & Security",
      "Third-party Integrations",
    ],
    technologies: ["React", "Next.js", "Node.js", "Express", "MongoDB"],
    span: "lg:col-span-7",
  },
  {
    title: "Static Website Development",
    description:
      "Fast, responsive, SEO-friendly websites that establish your online presence and showcase your brand professionally.",
    icon: Monitor,
    features: [
      "Business & Portfolio Websites",
      "Landing Pages",
      "Responsive Design",
      "SEO Optimization",
      "Performance Optimization",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    span: "lg:col-span-5",
  },
  {
    title: "Dynamic Website Development",
    description:
      "Interactive, database-driven websites that let you manage content, users, and business operations efficiently.",
    icon: Database,
    features: [
      "Admin Dashboards",
      "Content Management Systems",
      "User Authentication",
      "Booking & Contact Systems",
      "Database-driven Features",
    ],
    technologies: ["Next.js", "Node.js", "MongoDB", "Prisma", "REST APIs"],
    span: "lg:col-span-5",
  },
  {
    title: "UI/UX Design",
    description:
      "User-centered interfaces that combine thoughtful layouts, intuitive navigation, and visual consistency into engaging digital experiences.",
    icon: Palette,
    features: [
      "Wireframing & Prototyping",
      "Website UI Design",
      "Responsive Layouts",
      "Design Systems",
      "User Experience Improvements",
    ],
    technologies: ["Figma", "UI Design", "Prototyping", "Design Systems"],
    span: "lg:col-span-7",
  },
];

const approach = [
  {
    number: "01",
    title: "Discover",
    description: "Understanding your goals, requirements, and target audience.",
    icon: Search,
  },
  {
    number: "02",
    title: "Design",
    description: "Planning the structure and designing a clear user experience.",
    icon: Palette,
  },
  {
    number: "03",
    title: "Develop",
    description: "Building, testing, and refining your digital solution.",
    icon: Layers3,
  },
  {
    number: "04",
    title: "Deliver",
    description: "Launching your project with performance and quality in mind.",
    icon: Zap,
  },
];

/* -------------------------------------------------------------------------- */
/*  Motion variants                                                           */
/* -------------------------------------------------------------------------- */

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const wordVariants: Variants = {
  hidden: { opacity: 0, y: "60%", rotateX: -40 },
  visible: {
    opacity: 1,
    y: "0%",
    rotateX: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

/* -------------------------------------------------------------------------- */
/*  Signature element: spotlight + tilt service card                          */
/* -------------------------------------------------------------------------- */

function ServiceCard({ service }: { service: Service }) {
  const shouldReduceMotion = useReducedMotion();
  const Icon = service.icon;

  // Cursor position inside the card
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);

  // Tilt (springs make it feel weighty rather than twitchy)
  const rotX = useSpring(0, { stiffness: 180, damping: 18, mass: 0.6 });
  const rotY = useSpring(0, { stiffness: 180, damping: 18, mass: 0.6 });

  // Two masks: a tight one reveals a bright border, a wide one lights the surface.
  const borderMask = useMotionTemplate`radial-gradient(220px circle at ${mx}px ${my}px, black, transparent 75%)`;
  const surfaceMask = useMotionTemplate`radial-gradient(380px circle at ${mx}px ${my}px, black, transparent 70%)`;

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (shouldReduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mx.set(x);
    my.set(y);
    rotY.set((x / rect.width - 0.5) * 5);
    rotX.set(-(y / rect.height - 0.5) * 5);
  }

  function handlePointerLeave() {
    mx.set(-400);
    my.set(-400);
    rotX.set(0);
    rotY.set(0);
  }

  return (
    <motion.div
      variants={itemVariants}
      className={`${service.span} [perspective:1200px]`}
    >
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          shouldReduceMotion
            ? undefined
            : { rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }
        }
        className="group relative h-full rounded-2xl bg-border p-px transition-shadow duration-500 hover:shadow-[0_30px_80px_-30px] hover:shadow-foreground/25"
      >
        {/* Bright border that follows the cursor */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl bg-foreground/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ maskImage: borderMask, WebkitMaskImage: borderMask }}
        />

        <div className="relative flex h-full flex-col overflow-hidden rounded-[15px] bg-card p-6 sm:p-8">
          {/* Surface light that follows the cursor */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-foreground/[0.07] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ maskImage: surfaceMask, WebkitMaskImage: surfaceMask }}
          />

          {/* Faint dot texture, fades in on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:18px_18px] text-foreground/[0.07] group-hover:opacity-100"
          />

          {/* Icon */}
          <div className="relative flex items-start justify-between">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-xl bg-foreground/20 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="relative flex size-12 items-center justify-center rounded-xl border border-border bg-muted/60 transition-all duration-500 group-hover:-rotate-6 group-hover:scale-105 group-hover:border-foreground/40 group-hover:bg-foreground group-hover:text-background">
                <Icon className="size-5" />
              </div>
            </div>

            <ArrowUpRight className="size-5 text-muted-foreground/40 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
          </div>

          <h3 className="relative mt-7 text-xl font-semibold tracking-tight sm:text-2xl">
            {service.title}
          </h3>

          <p className="relative mt-3 max-w-prose text-sm leading-7 text-muted-foreground">
            {service.description}
          </p>

          {/* Features */}
          <ul className="relative mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {service.features.map((feature, i) => (
              <motion.li
                key={feature}
                initial={shouldReduceMotion ? false : { opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ delay: 0.15 + i * 0.07, duration: 0.45 }}
                className="flex items-center gap-2.5 text-[13px] text-muted-foreground transition-colors duration-300 group-hover:text-foreground/90"
              >
                <span className="flex size-4 shrink-0 items-center justify-center rounded-full border border-border bg-muted/50 transition-colors duration-300 group-hover:border-foreground/40 group-hover:bg-foreground group-hover:text-background">
                  <Check className="size-2.5" strokeWidth={3} />
                </span>
                {feature}
              </motion.li>
            ))}
          </ul>

          {/* Technologies, pinned to the bottom so cards in a row align */}
          <div className="relative mt-auto flex flex-wrap gap-2 border-t border-border pt-5">
            <div className="mt-6 flex w-full flex-wrap gap-2">
              {service.technologies.map((tech, i) => (
                <span
                  key={tech}
                  style={{ transitionDelay: `${i * 40}ms` }}
                  className="rounded-full border border-border bg-muted/40 px-3 py-1 text-[11px] text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-foreground/30 group-hover:text-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

const page = () => {
  const shouldReduceMotion = useReducedMotion();

  const reveal = shouldReduceMotion
    ? {}
    : {
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: { once: true, amount: 0.15 },
      };

  // Process timeline: the line draws itself as you scroll through the section
  const processRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: processRef,
    offset: ["start 75%", "end 60%"],
  });
  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  });
  const lineScale = shouldReduceMotion ? 1 : lineProgress;

  // The one orchestrated page-load moment: the headline
  const headlineWords = ["Turning", "ideas", "into", "digital", "experiences."];

  const heroGlowY = useTransform(scrollYProgress, [0, 1], [0, 0]);

  return (
    <Container className="min-h-screen pt-14">
      <main className="w-full">
        {/* Header */}
        <section className="mt-3 w-full">
          <div className="flex items-center justify-between border-b border-border px-4 py-2 sm:px-5 md:px-6">
            <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl">
              Services
            </h1>

            <span className="hidden items-center gap-2 text-[11px] text-muted-foreground sm:flex">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/60 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              Available for new projects
            </span>
          </div>
        </section>

        {/* Hero */}
        <section className="relative isolate overflow-hidden px-4 py-14 sm:px-5 sm:py-20 md:px-6 md:py-24">
          {/* Grid backdrop, faded at the edges */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 text-foreground/[0.06] [background-image:linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_70%_70%_at_30%_40%,black,transparent)] [-webkit-mask-image:radial-gradient(ellipse_70%_70%_at_30%_40%,black,transparent)]"
          />

          {!shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              style={{ y: heroGlowY }}
              className="pointer-events-none absolute -left-24 top-0 -z-10 size-96 rounded-full bg-foreground/[0.07] blur-3xl"
              animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.9, 0.5] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            />
          )}

          <div className="max-w-4xl">
            <motion.p
              className="mb-5 text-sm text-muted-foreground"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              Full Stack Developer & UI/UX Designer
            </motion.p>

            <motion.h2
              className="flex flex-wrap gap-x-[0.28em] text-4xl font-semibold leading-[1.05] tracking-tight [perspective:800px] sm:text-5xl md:text-7xl"
              initial={shouldReduceMotion ? false : "hidden"}
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.09, delayChildren: 0.2 },
                },
              }}
              aria-label={headlineWords.join(" ")}
            >
              {headlineWords.map((word, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className="inline-block overflow-hidden pb-[0.12em]"
                >
                  <motion.span
                    variants={wordVariants}
                    className={`inline-block origin-bottom ${
                      i >= 3 ? "text-muted-foreground" : ""
                    }`}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </motion.h2>

            <motion.p
              className="mt-7 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95, duration: 0.7 }}
            >
              I create modern websites and web applications that look great,
              work smoothly, and help businesses grow.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap items-center gap-3"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.7 }}
            >
              <Link
                href="/contact"
                className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-background/25 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full"
                />
                <span className="relative">Start a project</span>
                <ArrowUpRight className="relative size-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
              </Link>

              <a
                href="#services"
                className="rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors duration-300 hover:border-foreground/40 hover:bg-muted/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                See what I offer
              </a>
            </motion.div>
          </div>
        </section>

        {/* Services (bento) */}
        <section id="services" className="scroll-mt-6 px-4 pb-14 sm:px-5 md:px-6">
          <motion.div
            className="mb-6 flex items-end justify-between border-b border-border pb-4"
            {...reveal}
            variants={itemVariants}
          >
            <div>
              <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                What I offer
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Four ways I can help you build and launch.
              </p>
            </div>
            <span className="text-xs text-muted-foreground">
              {services.length} services
            </span>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 gap-4 lg:grid-cols-12"
            variants={containerVariants}
            {...reveal}
          >
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </motion.div>
        </section>

        {/* Process: a real sequence, so numbered steps and a connecting line make sense */}
        <section
          ref={processRef}
          className="px-4 py-12 sm:px-5 md:px-6"
        >
          <motion.div
            className="mb-10 border-b border-border pb-4"
            {...reveal}
            variants={itemVariants}
          >
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
              My approach
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              A simple process from concept to launch.
            </p>
          </motion.div>

          <div className="relative">
            {/* Track + progress line (horizontal on desktop) */}
            <div
              aria-hidden="true"
              className="absolute left-[19px] top-2 hidden h-[calc(100%-1rem)] w-px bg-border max-lg:block lg:left-0 lg:top-[19px] lg:h-px lg:w-full lg:block"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScale }}
              className="absolute left-[19px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-foreground lg:hidden"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleX: lineScale }}
              className="absolute left-0 top-[19px] hidden h-px w-full origin-left bg-foreground lg:block"
            />

            <motion.ol
              className="relative grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-6"
              variants={containerVariants}
              {...reveal}
            >
              {approach.map((step) => {
                const Icon = step.icon;
                return (
                  <motion.li
                    key={step.number}
                    variants={itemVariants}
                    className="group relative pl-14 lg:pl-0 lg:pt-14"
                  >
                    <div className="absolute left-0 top-0 flex size-10 items-center justify-center rounded-full border border-border bg-background transition-all duration-500 group-hover:scale-110 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
                      <Icon className="size-4" />
                    </div>

                    <div className="rounded-xl border border-border bg-card/60 p-5 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-foreground/30 group-hover:bg-card">
                      <span className="font-mono text-xs text-muted-foreground">
                        {step.number}
                      </span>
                      <h3 className="mt-2 text-base font-semibold">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-6 text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </motion.ol>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 py-12 sm:px-5 md:px-6">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative isolate overflow-hidden rounded-3xl border border-border bg-muted/30 p-8 sm:p-12"
          >
            {!shouldReduceMotion && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 -z-10 size-80 rounded-full bg-foreground/[0.08] blur-3xl"
                animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.85, 0.4] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
            )}

            <div className="relative z-10 max-w-2xl">
              <p className="text-sm text-muted-foreground">
                Have a project in mind?
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                Let&apos;s build something great together.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                Whether you need a simple website, a complete web application,
                or a thoughtful UI design, tell me about your idea.
              </p>

              <Link
                href="/contact"
                className="group/button relative mt-8 inline-flex items-center gap-2 overflow-hidden rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-background/25 to-transparent transition-transform duration-700 group-hover/button:translate-x-full"
                />
                <span className="relative">Start a project</span>
                <ArrowUpRight className="relative size-4 transition-transform duration-300 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5" />
              </Link>
            </div>

            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -right-10"
              animate={
                shouldReduceMotion
                  ? undefined
                  : { rotate: [0, 360] }
              }
              transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
            >
              <Globe
                className="size-56 text-foreground/[0.06] sm:size-72"
                strokeWidth={1}
              />
            </motion.div>
          </motion.div>
        </section>
      </main>
    </Container>
  );
};

export default page;