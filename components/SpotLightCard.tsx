
"use client";

import type { PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

const borderMask =
  "radial-gradient(220px circle at var(--spotlight-x, -400px) var(--spotlight-y, -400px), black, transparent 75%)";

const surfaceMask =
  "radial-gradient(380px circle at var(--spotlight-x, -400px) var(--spotlight-y, -400px), black, transparent 70%)";

export default function SpotLightCard({
  children,
  className,
}: SpotlightCardProps) {
  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;

    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();

    if (!rect.width || !rect.height) return;

    element.style.setProperty(
      "--spotlight-x",
      `${event.clientX - rect.left}px`
    );

    element.style.setProperty(
      "--spotlight-y",
      `${event.clientY - rect.top}px`
    );
  }

  function handlePointerLeave(event: PointerEvent<HTMLDivElement>) {
    const element = event.currentTarget;

    element.style.setProperty("--spotlight-x", "-400px");
    element.style.setProperty("--spotlight-y", "-400px");
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "group/spotlight relative h-full rounded-2xl bg-border p-px",
        "transition-shadow duration-300",
        "hover:shadow-[0_20px_60px_-30px] hover:shadow-foreground/20",
        className
      )}
    >
      {/* Spotlight border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl bg-foreground/70 opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100"
        style={{
          maskImage: borderMask,
          WebkitMaskImage: borderMask,
        }}
      />

      {/* Card surface */}
      <div className="relative h-full overflow-hidden rounded-[15px] bg-card">
        {/* Spotlight surface */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-foreground/[0.07] opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100"
          style={{
            maskImage: surfaceMask,
            WebkitMaskImage: surfaceMask,
          }}
        />

        {/* Subtle dot texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(currentColor_1px,transparent_1px)] [background-size:18px_18px] text-foreground/[0.06] opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100"
        />

        {/* Content */}
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  );
}
