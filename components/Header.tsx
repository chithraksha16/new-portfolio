
"use client";

import React, { useState } from "react";
import Container from "./Container";
import Link from "next/link";
import Image from "next/image";
import CommandMenu from "./CommandMenu";
import { PullCordTheme } from "./PullCordTheme";

import {
  motion,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";

const Header = () => {
  const [hovered, setHovered] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState<boolean>(false);

  const { scrollY } = useScroll();

  const navItems = [
    { title: "Home", href: "/" },
    { title: "Services", href: "/services" },
    { title: "Contact", href: "/contact" },
  ];

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  return (
    <>
      <Container>
        <motion.div
          animate={{
            boxShadow: scrolled
              ? "var(--shadow-acerternity)"
              : "none",
            width: scrolled ? "55%" : "100%",
            y: scrolled ? 10 : 0,
          }}
          transition={{
            duration: 0.3,
            ease: "linear",
          }}
          className="
            w-full fixed max-w-4xl
            bg-white/80 dark:bg-neutral-950/80
            text-neutral-900 dark:text-white
          backdrop-blur-xl
          
            inset-x-0 top-0 mx-auto z-50
            h-16 p-5 rounded-full
            flex justify-between items-center mt-2
          "
        >
          <Image
            width={70}
            height={70}
            className="rounded-full size-10"
            src="/chithraksha logo.webp"
            alt="Chithraksha logo"
          />

          <div className="flex items-center gap-7 font-sans font-normal text-[15px]">
            <div className="flex gap-7">
              {navItems.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative rounded-md p-1"
                  onMouseEnter={() => setHovered(idx)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {hovered === idx && (
                    <motion.span
                      layoutId="navbar-hover"
                      className="absolute inset-0 rounded-md bg-neutral-100 dark:bg-neutral-800"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 25,
                      }}
                    />
                  )}

                  <span className="relative z-10">
                    {item.title}
                  </span>
                </Link>
              ))}
            </div>

            <CommandMenu />
          </div>
        </motion.div>
      </Container>

      <PullCordTheme />
    </>
  );
};

export default Header;
