
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";

const projects = [
  {
    title: "Raviraj Dental Clinic",
    description:
      "A modern dental clinic website designed to build patient trust, showcase dental services, and make appointment enquiries easier through a clean, professional digital experience.",
    image: "/raviraj-dental.webp",
    demoUrl: "https://ravirajdentalclinic.com",
    githubUrl: "",
    tags: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Figma",
      "Vercel",
    ],
    features: [
      "Modern, patient-focused design to establish trust and credibility.",
      "Responsive layouts optimized for mobile, tablet, and desktop.",
      "Dedicated sections showcasing dental treatments and services.",
      "Clear contact and appointment enquiry options.",
      "Custom UI designed in Figma and developed with Next.js and React.",
      "Deployed and hosted on Vercel.",
    ],
  },
  {
    title: "Ieoweb",
    description:
      "A professional digital marketing agency website designed to strengthen brand identity, showcase marketing services, and help convert website visitors into potential clients.",
    image: "/ieoweb.webp",
    demoUrl: "",
    githubUrl: "",
    tags: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Figma",
      "Vercel",
    ],
    features: [
      "Premium UI design reflecting the agency's brand identity.",
      "Service-focused sections to communicate marketing solutions.",
      "Conversion-focused layouts with strategic calls to action.",
      "Fully responsive experience across all devices.",
      "Designed in Figma and developed using Next.js and React.",
      "Deployed through Vercel.",
    ],
  },
  {
    title: "Presign Technology",
    description:
      "A corporate website for a mechanical manufacturing and services company, showcasing its industrial capabilities, engineering expertise, and service offerings through a professional digital presence.",
    image: "/presign-mechanical.webp",
    demoUrl: "",
    githubUrl: "",
    tags: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Figma",
      "Vercel",
    ],
    features: [
      "Industrial-focused design reflecting the company's expertise.",
      "Dedicated sections for mechanical manufacturing and services.",
      "Professional presentation of company capabilities and offerings.",
      "Responsive interface optimized for all screen sizes.",
      "Custom UI designed in Figma.",
      "Built with Next.js and React and deployed on Vercel.",
    ],
  },
];

export default function ProjectsPage() {
  return (
    <main className="h-auto bg-background text-foreground">

      <section className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 lg:pt-15">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">
            My Work
          </p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Featured Projects
            <span className="text-primary">.</span>
          </h1>

          <p className="mt-5 leading-relaxed text-muted-foreground">
            A collection of projects where I turn ideas into
            functional, responsive, and meaningful digital
            experiences using modern technologies.
          </p>
        </motion.div>

        {/* Overlapping Projects */}
        <div className="relative space-y-0">

          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.6,
                ease: "easeOut",
              }}
              style={{
                zIndex: index + 1,
                top: `${100 + index * 20}px`,
              }}
              className="
                sticky
                mb-12
                overflow-hidden
                rounded-2xl
                border border-border
                bg-background
                p-5
                shadow-[0_-8px_30px_rgba(0,0,0,0.04)]
                transition-shadow duration-300
                hover:shadow-xl
                sm:p-8
                lg:p-10
              "
            >
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">

                {/* Image */}
                <div className="group relative aspect-16/10 overflow-hidden rounded-xl border border-border bg-muted">

                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="
                      object-cover
                      transition-transform
                      duration-700
                      group-hover:scale-105
                    "
                  />

                  <span className="absolute left-4 top-4 rounded-full border border-border bg-background/90 px-3 py-1 text-xs font-medium backdrop-blur">
                    0{index + 1} / 0{projects.length}
                  </span>
                </div>

                {/* Project Details */}
                <div className="flex flex-col justify-center">

                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                    Project 0{index + 1}
                  </p>

                  <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {project.title}
                    <span className="text-primary">.</span>
                  </h2>

                  <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="mt-6">
                    <h3 className="mb-3 text-sm font-semibold">
                      Key Features
                    </h3>

                    <ul className="space-y-2.5">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex gap-3 text-sm leading-6 text-muted-foreground"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mt-6">
                    <h3 className="mb-3 text-sm font-semibold">
                      Technologies
                    </h3>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="
                            rounded-md
                            border border-border
                            bg-muted/50
                            px-2.5 py-1.5
                            text-xs
                            text-muted-foreground
                            transition-colors
                            hover:border-primary/50
                            hover:text-foreground
                          "
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Project Links */}
                  <div className="mt-7 flex flex-wrap items-center gap-3">

                    {project.demoUrl && (
                      <Link
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          inline-flex items-center gap-2
                          rounded-full
                          bg-primary
                          px-5 py-2.5
                          text-sm font-medium
                          text-primary-foreground
                          transition-opacity
                          hover:opacity-85
                        "
                      >
                        Live Demo
                        <ExternalLink size={15} />
                      </Link>
                    )}

                    {project.githubUrl && (
                      <Link
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          inline-flex items-center gap-2
                          rounded-full
                          border border-border
                          px-5 py-2.5
                          text-sm font-medium
                          transition-colors
                          hover:bg-muted
                        "
                      >
                        <ArrowUpRight size={16} />
                        Source Code
                        <ArrowUpRight size={15} />
                      </Link>
                    )}

                  </div>
                </div>
              </div>
            </motion.article>
          ))}

        </div>

      </section>
    </main>
  );
}
