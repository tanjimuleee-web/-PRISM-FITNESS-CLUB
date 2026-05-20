import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/ui/FadeIn";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  centered?: boolean;
  className?: string;
}

export function SectionHeader({
  badge,
  title,
  subtitle,
  dark = false,
  centered = true,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn(centered && "text-center", className)}>
      {badge && (
        <FadeIn delay={0.05}>
          <span
            className={cn(
              "inline-block text-xs font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-4",
              dark
                ? "bg-forest/30 text-[#52d9a0] border border-forest/40"
                : "bg-forest/10 text-forest border border-forest/20"
            )}
          >
            {badge}
          </span>
        </FadeIn>
      )}
      <FadeIn delay={0.15}>
        <h2
          className={cn(
            "font-display font-bold leading-tight text-balance",
            "text-3xl sm:text-4xl lg:text-5xl",
            dark ? "text-white" : "text-charcoal"
          )}
        >
          {title}
        </h2>
      </FadeIn>
      {subtitle && (
        <FadeIn delay={0.25}>
          <p
            className={cn(
              "mt-4 text-lg leading-relaxed max-w-2xl",
              centered && "mx-auto",
              dark ? "text-white/60" : "text-charcoal/60"
            )}
          >
            {subtitle}
          </p>
        </FadeIn>
      )}
    </div>
  );
}
