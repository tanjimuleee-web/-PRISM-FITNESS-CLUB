"use client";

import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MEMBERSHIPS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export default function MembershipPricing() {
  return (
    <section id="pricing" className="bg-warm-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Membership Plans"
          title="Invest in Your Best Self"
          subtitle="Transparent pricing. No hidden fees. Cancel anytime. Choose the plan that matches your commitment."
          dark={false}
          className="mb-16 lg:mb-20"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center"
        >
          {MEMBERSHIPS.map((plan) => (
            <motion.div
              key={plan.name}
              variants={cardVariants}
              className={cn(
                "relative rounded-2xl overflow-hidden",
                plan.highlighted
                  ? "md:-mt-4 md:mb-4 pricing-highlight-border shadow-pricing-glow animate-pulse-glow"
                  : "border border-forest/15 bg-white shadow-sm"
              )}
            >
              {/* Highlighted background */}
              {plan.highlighted && (
                <div className="absolute inset-0 bg-gradient-to-br from-[#0a1a10] via-[#0f2318] to-[#0d1f14]" />
              )}

              {/* Popular badge */}
              {plan.badge && (
                <div className="absolute top-0 left-0 right-0 flex justify-center -translate-y-0">
                  <div
                    className={cn(
                      "text-[10px] font-black tracking-[0.18em] uppercase px-5 py-1.5 rounded-b-xl",
                      plan.highlighted
                        ? "bg-forest text-white"
                        : "bg-charcoal/10 text-charcoal/60"
                    )}
                  >
                    {plan.badge}
                  </div>
                </div>
              )}

              <div className={cn("relative p-8", plan.badge && "pt-10")}>
                {/* Plan name */}
                <h3
                  className={cn(
                    "font-display font-bold text-2xl mb-1",
                    plan.highlighted ? "text-white" : "text-charcoal"
                  )}
                >
                  {plan.name}
                </h3>
                <p
                  className={cn(
                    "text-sm leading-relaxed mb-6",
                    plan.highlighted ? "text-white/55" : "text-charcoal/55"
                  )}
                >
                  {plan.description}
                </p>

                {/* Price */}
                <div className="flex items-baseline gap-1 mb-6">
                  <span
                    className={cn(
                      "font-display font-black",
                      plan.highlighted ? "text-white" : "text-charcoal",
                      "text-5xl"
                    )}
                  >
                    ${plan.price}
                  </span>
                  <span
                    className={cn(
                      "text-sm",
                      plan.highlighted ? "text-white/50" : "text-charcoal/50"
                    )}
                  >
                    {plan.period}
                  </span>
                </div>

                {/* CTA */}
                <Button
                  size="lg"
                  variant={plan.highlighted ? "default" : "outline-dark"}
                  className="w-full mb-7"
                  asChild
                >
                  <a href="#contact">{plan.cta}</a>
                </Button>

                {/* Divider */}
                <div
                  className={cn(
                    "border-t mb-6",
                    plan.highlighted ? "border-white/10" : "border-forest/10"
                  )}
                />

                {/* Features */}
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div
                        className={cn(
                          "w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5",
                          plan.highlighted
                            ? "bg-forest/40 text-[#7dffb8]"
                            : "bg-forest/10 text-forest"
                        )}
                      >
                        <Check className="w-3 h-3" strokeWidth={3} />
                      </div>
                      <span
                        className={cn(
                          "text-sm",
                          plan.highlighted ? "text-white/70" : "text-charcoal/70"
                        )}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust line */}
        <div className="mt-10 text-center text-charcoal/40 text-sm">
          <div className="flex items-center justify-center gap-1.5 mb-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
          </div>
          Rated 4.9/5 from 1,200+ member reviews · Cancel anytime · No contracts
        </div>
      </div>
    </section>
  );
}
