
"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";

import Container from "./Container";
import { useSound } from "@/hooks/use-sound";

import {
  Sun,
  Moon,
  Menu,
  X,
} from "lucide-react";

import {
  LazyMotion,
  domAnimation,
  m,
  AnimatePresence,
  MotionConfig,
} from "framer-motion";

// Split heavy components into separate chunks
const CommandMenu = dynamic(
  () => import("./CommandMenu"),
  {
    ssr: false,
    loading: () => null,
  }
);

const PullCordTheme = dynamic(
  () =>
    import("./PullCordTheme").then(
      (mod) => mod.PullCordTheme
    ),
  {
    ssr: false,
    loading: () => null,
  }
);

const navItems = [
  { title: "Home", href: "/" },
  { title: "Services", href: "/services" },
  { title: "Contact", href: "/contact" },
];

const iconBtn =
  "lg:hidden grid size-9 shrink-0 place-items-center rounded-full transition-colors hover:bg-neutral-100 active:scale-95 dark:hover:bg-neutral-800 sm:size-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  const pathname = usePathname();
  const headerRef = useRef<HTMLDivElement>(null);

  const playClick = useSound("/audio/ui-sounds/click.wav");

  const { theme, setTheme, resolvedTheme } = useTheme();

  // Mount and desktop detection
  useEffect(() => {
    setMounted(true);

    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const updateScreen = () => {
      const desktop = mediaQuery.matches;

      setIsDesktop(desktop);

      if (desktop) {
        setMenuOpen(false);
      }
    };

    updateScreen();

    mediaQuery.addEventListener("change", updateScreen);

    return () => {
      mediaQuery.removeEventListener("change", updateScreen);
    };
  }, []);

  // Optimized scroll detection
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;

      setScrolled((previous) =>
        previous === isScrolled ? previous : isScrolled
      );
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Close menu on outside click and Escape
  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const isDark = mounted && (resolvedTheme ?? theme) === "dark";

  const toggleTheme = () => {
    playClick();
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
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
                transition-[transform,box-shadow] duration-300 ease-linear
                ${
                  scrolled
                    ? "w-[92%] sm:w-[85%] lg:w-[75%] xl:w-[55%] translate-y-2.5 shadow-(--shadow-acerternity)"
                    : "w-[92%] sm:w-[90%] lg:w-full translate-y-0 shadow-none"
                }
              `}
            >
              {/* Logo */}
              <Link
                href="/"
                aria-label="Home"
                className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Image
                  width={70}
                  height={70}
                  className="size-9 rounded-full object-cover sm:size-10"
                  src="/chithraksha logo.webp"
                  alt="Chithraksha logo"
                  priority
                />
              </Link>

              {/* Right Side */}
              <div className="flex min-w-0 items-center gap-1 font-sans text-[15px] font-normal sm:gap-2 lg:gap-7">

                {/* Desktop Navigation */}
                <nav
                  aria-label="Main navigation"
                  className="hidden items-center gap-5 lg:flex xl:gap-7"
                >
                  {navItems.map((item) => {
                    const active = pathname === item.href;

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className="group relative rounded-md p-1"
                      >
                        <span
                          aria-hidden="true"
                          className={`
                            absolute inset-0 rounded-md
                            bg-neutral-100 dark:bg-neutral-800
                            transition-opacity duration-200
                            ${
                              active
                                ? "opacity-100"
                                : "opacity-0 group-hover:opacity-100"
                            }
                          `}
                        />

                        <span className="relative z-10">
                          {item.title}
                        </span>
                      </Link>
                    );
                  })}
                </nav>

                {/* Theme Toggle */}
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={
                    mounted
                      ? isDark
                        ? "Switch to light mode"
                        : "Switch to dark mode"
                      : "Toggle theme"
                  }
                  className={iconBtn}
                >
                  {mounted && isDark ? (
                    <Sun
                      size={20}
                      aria-hidden="true"
                    />
                  ) : (
                    <Moon
                      size={20}
                      aria-hidden="true"
                    />
                  )}
                </button>

                {/* Mobile Menu Toggle */}
                <button
                  type="button"
                  onClick={() => setMenuOpen((previous) => !previous)}
                  aria-label={menuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={menuOpen}
                  aria-controls="mobile-navigation"
                  className={iconBtn}
                >
                  {menuOpen ? (
                    <X size={20} aria-hidden="true" />
                  ) : (
                    <Menu size={20} aria-hidden="true" />
                  )}
                </button>

                {/* Command Menu */}
                <CommandMenu />
              </div>

              {/* Mobile Navigation */}
              <AnimatePresence initial={false}>
                {menuOpen && (
                  <m.nav
                    id="mobile-navigation"
                    aria-label="Mobile navigation"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="
                      absolute left-0 right-0 top-full mt-2
                      flex max-h-[calc(100dvh-5rem)] flex-col
                      overflow-y-auto rounded-3xl border
                      border-neutral-200 bg-white/90 p-2
                      shadow-lg backdrop-blur-xl
                      dark:border-neutral-800 dark:bg-neutral-950/90
                      lg:hidden
                    "
                  >
                    {navItems.map((item) => {
                      const active = pathname === item.href;

                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setMenuOpen(false)}
                          className={`
                            rounded-2xl px-4 py-3 text-[15px]
                            transition-colors
                            hover:bg-neutral-100
                            focus-visible:outline-none
                            focus-visible:ring-2 focus-visible:ring-ring
                            dark:hover:bg-neutral-800
                            ${
                              active
                                ? "bg-neutral-100 font-medium dark:bg-neutral-800"
                                : ""
                            }
                          `}
                        >
                          {item.title}
                        </Link>
                      );
                    })}
                  </m.nav>
                )}
              </AnimatePresence>
            </div>
          </Container>

          {/* Pull Cord - Desktop Only */}
          {isDesktop && (
            <div className="hidden lg:block">
              <PullCordTheme />
            </div>
          )}
        </>
      </MotionConfig>
    </LazyMotion>
  );
};

export default Header;
