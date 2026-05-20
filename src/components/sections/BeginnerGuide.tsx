"use client";

import { motion } from "framer-motion";
import { ClipboardList, Target, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BEGINNER_STEPS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  ClipboardList,
  Target,
  Rocket,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.18, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export default function BeginnerGuide() {
  return (
    <section id="beginners" className="section-dark-alt py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="New to Fitness?"
          title="Your Journey Starts in 3 Simple Steps"
          subtitle="No experience needed. We've designed an onboarding path that takes you from zero to confident in your very first week."
          dark
          className="mb-16 lg:mb-20"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {BEGINNER_STEPS.map((step, index) => {
            const Icon = iconMap[step.icon] ?? Target;
            const isLast = index === BEGINNER_STEPS.length - 1;

            return (
              <motion.div
                key={step.step}
                variants={cardVariants}
                className="relative"
              >
                {/* Connector arrow (hidden on last) */}
                {!isLast && (
                  <div className="hidden md:block absolute top-12 -right-4 z-10">
                    <div className="w-8 h-[2px] bg-gradient-to-r from-forest to-transparent" />
                    <div
                      className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0"
                      style={{
                        borderTop: "5px solid transparent",
                        borderBottom: "5px solid transparent",
                        borderLeft: "7px solid #2D6A4F",
                      }}
                    />
                  </div>
                )}

                <div className="h-full glass-card rounded-2xl p-7 hover:border-forest/30 transition-all duration-300 hover:shadow-card-glass group">
                  {/* Step number */}
                  <div className="relative mb-6">
                    <span
                      className="absolute -top-2 -left-1 font-display font-black leading-none select-none"
                      style={{
                        fontSize: "5rem",
                        color: "rgba(45,106,79,0.12)",
                        lineHeight: 1,
                      }}
                    >
                      {step.step}
                    </span>

                    {/* Icon circle */}
                    <div className="relative z-10 w-14 h-14 rounded-xl bg-forest flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-white text-xl mb-3 leading-snug group-hover:text-[#7dffb8] transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-white/55 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button size="lg" asChild className="group">
            <a href="#contact">
              Book Free Assessment
              <span className="ml-1 opacity-70 group-hover:opacity-100 transition-opacity">→</span>
            </a>
          </Button>
          <p className="text-white/35 text-xs mt-3">
            No commitment required · 30 minutes · 100% free
          </p>
        </div>
      </div>
    </section>
  );
}
