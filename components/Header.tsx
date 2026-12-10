"use client";

import React, { useEffect, useRef, useState } from "react";
import Container from "./Container";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import CommandMenu from "./CommandMenu";
import { PullCordTheme } from "./PullCordTheme";
import { useTheme } from "next-themes";
import { useSound } from "@/hooks/use-sound";

import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";

const navItems = [
  { title: "Home", href: "/" },
  { title: "Services", href: "/services" },
  { title: "Contact", href: "/contact" },
];


const iconBtn =
  "lg:hidden size-9 sm:size-10 shrink-0 grid place-items-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 active:scale-95 transition";

const Header = () => {
  const [hovered, setHovered] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const pathname = usePathname();
  const headerRef = useRef<HTMLDivElement>(null);

  const playClick = useSound("/audio/ui-sounds/click.wav");

  const { theme, setTheme, resolvedTheme } = useTheme();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  useEffect(() => setMounted(true), []);

  // Close the menu when the route changes
  useEffect(() => setMenuOpen(false), [pathname]);

  // Close the menu when resizing up to desktop (lg = 1024px)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setMenuOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Close on outside click / Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e: MouseEvent | TouchEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("touchstart", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("touchstart", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const isDark = (resolvedTheme ?? theme) === "dark";
  const toggleTheme = () => { 
    playClick();
    setTheme(isDark ? "light" : "dark");
  }

  return (
    <>
      <Container>
        <div
          ref={headerRef}
          className={`
            fixed inset-x-0 mx-auto z-50 max-w-4xl
            top-[max(0.5rem,env(safe-area-inset-top))]
            h-14 sm:h-16
            px-3 sm:px-4 lg:px-5
            flex items-center justify-between gap-2
            rounded-full backdrop-blur-xl
            bg-white/80 dark:bg-neutral-950/10
            text-neutral-900 dark:text-white
            transition-[width,transform,box-shadow] duration-300 ease-linear
            ${
              scrolled
                ? "w-[92%] sm:w-[85%] lg:w-[75%] xl:w-[55%] translate-y-2.5 shadow-[var(--shadow-acerternity)]"
                : "w-[92%] sm:w-[90%] lg:w-full translate-y-0 shadow-none"
            }
          `}
        >
          {/* Logo */}
          <Link href="/" aria-label="Home" className="shrink-0">
            <Image
              width={70}
              height={70}
              className="rounded-full size-9 sm:size-10"
              src="/chithraksha logo.webp"
              alt="Chithraksha logo"
              priority
            />
          </Link>

          {/* Right side */}
          <div className="flex items-center gap-1 sm:gap-2 lg:gap-7 font-sans font-normal text-[15px] min-w-0">
            {/* Desktop nav links (lg and up) */}
            <div className="hidden lg:flex gap-5 xl:gap-7">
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
                  <span className="relative z-10">{item.title}</span>
                </Link>
              ))}
            </div>

            {/* Theme toggle (mobile + tablet) */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className={iconBtn}
            >
              {mounted && isDark ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            {/* Hamburger (mobile + tablet) */}
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className={iconBtn}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {menuOpen ? (
                  <path d="M18 6 6 18M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>

            {/* Search (all screens) */}
            <CommandMenu />
          </div>

          {/* Mobile / tablet dropdown */}
          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="
                  lg:hidden absolute top-full left-0 right-0 mt-2
                  max-h-[calc(100dvh-5rem)] overflow-y-auto
                  rounded-3xl p-2
                  bg-white/90 dark:bg-neutral-950/80
                  backdrop-blur-xl
                  border border-neutral-200 dark:border-neutral-800
                  shadow-lg
                  flex flex-col
                "
              >
                {navItems.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`rounded-2xl px-4 py-3 text-[15px] transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-800 ${
                        active ? "bg-neutral-100 dark:bg-neutral-800 font-medium" : ""
                      }`}
                    >
                      {item.title}
                    </Link>
                  );
                })}
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </Container>

      {/* Pull cord: large screens only */}
      <div className="hidden lg:block">
        <PullCordTheme />
      </div>
    </>
  );
};

export default Header;