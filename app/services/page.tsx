
import {
  ArrowUpRight,
  Check,
  type LucideIcon,
} from "lucide-react";

import SpotLightCard from "@/components/SpotLightCard";

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
  technologies: string[];
  span: string;
};

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <div className={`${service.span} min-w-0`}>
      <SpotLightCard>
        <article className="flex h-full flex-col p-6 sm:p-8">
          {/* Icon and Arrow */}
          <div className="flex items-start justify-between">
            <div className="relative flex size-12 items-center justify-center rounded-xl border border-border bg-muted/60 transition-all duration-300 group-hover/spotlight:-rotate-6 group-hover/spotlight:scale-105 group-hover/spotlight:border-foreground/40 group-hover/spotlight:bg-foreground group-hover/spotlight:text-background">
              <Icon
                className="size-5"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </div>

            <ArrowUpRight
              className="size-5 text-muted-foreground/40 transition-all duration-300 group-hover/spotlight:-translate-y-0.5 group-hover/spotlight:translate-x-0.5 group-hover/spotlight:text-foreground"
              aria-hidden="true"
            />
          </div>

          {/* Service Title */}
          <h3 className="mt-7 text-xl font-semibold tracking-tight sm:text-2xl">
            {service.title}
          </h3>

          {/* Description */}
          <p className="mt-3 max-w-prose text-sm leading-7 text-muted-foreground">
            {service.description}
          </p>

          {/* Features */}
          <ul className="mt-6 mb-8 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
            {service.features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2.5 text-[13px] text-muted-foreground transition-colors duration-300 group-hover/spotlight:text-foreground/90"
              >
                <span className="flex size-4 shrink-0 items-center justify-center rounded-full border border-border bg-muted/50 transition-colors duration-300 group-hover/spotlight:border-foreground/40 group-hover/spotlight:bg-foreground group-hover/spotlight:text-background">
                  <Check
                    className="size-2.5"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                </span>

                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {/* Technologies */}
          <div className="mt-auto flex flex-wrap gap-2 border-t border-border pt-5">
            {service.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-muted/40 px-3 py-1 text-[11px] text-muted-foreground transition-colors duration-300 group-hover/spotlight:border-foreground/30 group-hover/spotlight:text-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </article>
      </SpotLightCard>
    </div>
  );
}
