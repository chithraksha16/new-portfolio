
"use client";

import Link from "next/link";
import Container from "@/components/Container";
import Form from "@/components/Form";
import { motion, MotionConfig, type Variants } from "framer-motion";

import {
  Mail,
  MapPin,
  ArrowUpRight,
  Clock,
  Phone,
  MessageCircle,
} from "lucide-react";

import { FaLinkedin, FaGithub } from "react-icons/fa";

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "chithrakshakharvi@gmail.com",
    href: "mailto:chithrakshakharvi@gmail.com",
    description: "Send me an email anytime",
  },
  {
    icon: Phone,
    label: "Phone / WhatsApp",
    value: "+91 81052 80460",
    href: "https://wa.me/918105280460",
    description: "Available for calls and messages",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "India",
    href: null,
    description: "Available for remote opportunities",
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "24–48 Hours",
    href: null,
    description: "Usually respond within a day",
  },
];

const socials = [
  {
    name: "GitHub",
    href: "https://github.com/chithraksha16",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/chithraksha.",
    icon: FaLinkedin,
  },
];

// Animation variants
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariant: Variants = {
  hidden: { opacity: 0, y: 25, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function ContactPage() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="w-full overflow-hidden">
        <Container className="py-10 sm:py-14">
          <div className="mx-auto max-w-4xl">

            {/* Hero Section */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="mb-12 text-center sm:mb-16"
            >
              <motion.div variants={fadeUp}>
                <span className="mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium text-muted-foreground">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                  </span>
                  Available for opportunities
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
              >
                Let&apos;s start a conversation.
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base"
              >
                Have a project in mind, an opportunity to discuss, or just want
                to connect? I&apos;d love to hear from you.
              </motion.p>
            </motion.div>

            <div className="flex flex-col gap-12 sm:gap-16">

              {/* Contact Information */}
              <section className="px-4 sm:px-8">

                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  className="mb-7"
                >
                  <h2 className="text-xl font-semibold sm:text-2xl">
                    Get in touch
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Feel free to reach out through any of the following channels.
                  </p>
                </motion.div>

                {/* Contact Cards */}
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                >
                  {contactDetails.map((item) => {
                    const Icon = item.icon;

                    return (
                      <motion.div
                        key={item.label}
                        variants={cardVariant}
                        whileHover={{
                          y: -5,
                          transition: { duration: 0.25 },
                        }}
                        className="group flex items-start gap-4 rounded-2xl border bg-card p-5 transition-colors duration-300 hover:bg-muted/40 sm:p-6"
                      >
                        <motion.div
                          whileHover={{ rotate: -8, scale: 1.08 }}
                          transition={{ type: "spring", stiffness: 300 }}
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-background"
                        >
                          <Icon className="h-5 w-5 transition-colors group-hover:text-muted-foreground" />
                        </motion.div>

                        <div className="min-w-0">
                          <p className="text-xs font-medium text-muted-foreground">
                            {item.label}
                          </p>

                          {item.href ? (
                            <Link
                              href={item.href}
                              target={
                                item.href.startsWith("http")
                                  ? "_blank"
                                  : undefined
                              }
                              rel={
                                item.href.startsWith("http")
                                  ? "noopener noreferrer"
                                  : undefined
                              }
                              className="mt-1 inline-flex max-w-full items-center gap-1 break-all text-sm font-medium transition-colors hover:text-muted-foreground"
                            >
                              {item.value}
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </Link>
                          ) : (
                            <p className="mt-1 text-sm font-medium">
                              {item.value}
                            </p>
                          )}

                          <p className="mt-1 text-xs leading-5 text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>

                {/* Social Links */}
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="mt-8"
                >
                  <p className="mb-4 text-sm font-medium">Find me on</p>

                  <div className="flex flex-wrap gap-3">
                    {socials.map((social, index) => {
                      const Icon = social.icon;

                      return (
                        <motion.div
                          key={social.name}
                          initial={{ opacity: 0, y: 15 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{
                            delay: index * 0.12,
                            duration: 0.4,
                          }}
                          whileHover={{ y: -4 }}
                        >
                          <Link
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-colors duration-300 hover:bg-muted"
                          >
                            <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                            {social.name}
                            <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>

                {/* Availability Card */}
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  whileHover={{ y: -3 }}
                  className="mt-8 flex items-start gap-4 rounded-2xl border bg-muted/30 p-5 transition-colors duration-300 hover:bg-muted/50 sm:p-6"
                >
                  <motion.div
                    animate={{ scale: [1, 1.06, 1] }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-background"
                  >
                    <MessageCircle className="h-5 w-5" />
                  </motion.div>

                  <div>
                    <h3 className="text-sm font-semibold">
                      Open to new opportunities
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      Currently open to full-time roles, freelance projects,
                      and meaningful collaborations. Let&apos;s build something
                      great together.
                    </p>
                  </div>
                </motion.div>
              </section>

              {/* Decorative Divider */}
              <motion.div
                initial={{ opacity: 0, scaleX: 0.7 }}
                whileInView={{ opacity: 1, scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="h-8 w-full origin-center border-y border-gray-200 text-gray-300 dark:border-white/10 dark:text-white/10"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, currentColor 0, currentColor 1px, transparent 1px, transparent 8px)",
                }}
              />

              {/* Contact Form */}
              <section className="w-full px-4 sm:px-8">

                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  className="mb-7"
                >
                  <h2 className="text-xl font-semibold sm:text-2xl">
                    Send me a message
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Tell me a little about what you have in mind. I&apos;ll get
                    back to you as soon as possible.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.7,
                    ease: "easeOut",
                  }}
                  className="w-full rounded-2xl border bg-card p-5 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-8"
                >
                  <Form />
                </motion.div>

                {/* Bottom Divider */}
                <motion.div
                  initial={{ opacity: 0, scaleX: 0.7 }}
                  whileInView={{ opacity: 1, scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className="mt-12 h-8 w-full origin-center border-y border-gray-200 text-gray-300 dark:border-white/10 dark:text-white/10"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(45deg, currentColor 0, currentColor 1px, transparent 1px, transparent 8px)",
                  }}
                />
              </section>
            </div>
          </div>
        </Container>
      </main>
    </MotionConfig>
  );
}
