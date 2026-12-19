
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
    image: "/rrdcimg.webp",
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
    image: "/ieowebimg.webp",
    demoUrl: "https://www.ieoweb.com/",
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
    image: "/presignimg.webp",
    demoUrl: "https://YOUR-PRESIGN-URL.vercel.app",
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

export default function FreelanceProjects() {
  return (
    <main className="min-h-screen ">

      <section className="mx-auto max-w-6xl  pt-4">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16  "
        >
          {/* <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">
            Real Work. Real Results
          </p> */}
         <div className="flex w-full items-center justify-between border-b border-border px-4 py-3 sm:px-5 md:px-6">
  <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl">
    Selected Client Work
  </h2>

  <span className="hidden font-mono text-[11px] text-muted-foreground sm:block">
    ~/client-projects
  </span>
</div>

          <p className="mt-5 leading-relaxed text-muted-foreground px-4 ">
            Explore websites I've designed and developed for businesses,
            combining thoughtful UI/UX, modern technologies, and
            performance-focused development to build digital experiences
            that strengthen brands and turn visitors into customers.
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
                flex
                min-h-[100vh]
                flex-col
                justify-center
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
              <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">

                {/* Project Image + Live Link */}
                <div className="flex flex-col gap-4">

                  <div className="group relative aspect-16/10 overflow-hidden rounded-xl border border-border bg-muted">

                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      loading="eager"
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

                  {/* Live Demo Below Image */}
                  <Link
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      group
                      inline-flex
                      w-fit
                      items-center
                      gap-2
                      rounded-full
                      bg-primary
                      px-5
                      py-2.5
                      text-sm
                      font-medium
                      text-primary-foreground
                      transition-all
                      duration-300
                      hover:opacity-85
                    "
                  >
                    Live Demo

                    <ExternalLink
                      size={15}
                      className="
                        transition-transform
                        duration-300
                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                      "
                    />
                  </Link>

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
                  <div className="mt-5">

                    <h3 className="mb-3 text-sm font-semibold">
                      Key Features
                    </h3>

                    <ul className="space-y-2">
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
                  <div className="mt-5">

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

                  {/* Source Code */}
                  {project.githubUrl && (
                    <div className="mt-5">

                      <Link
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          inline-flex
                          items-center
                          gap-2
                          rounded-full
                          border border-border
                          px-5 py-2.5
                          text-sm
                          font-medium
                          transition-colors
                          hover:bg-muted
                        "
                      >
                        Source Code
                        <ArrowUpRight size={16} />
                      </Link>

                    </div>
                  )}

                </div>
              </div>
            </motion.article>
          ))}

        </div>

      </section>
    </main>
  );
}
