"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Dumbbell,
  Flame,
  PersonStanding,
  Zap,
  TrendingUp,
  Users,
  ArrowRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PROGRAMS } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Dumbbell,
  Flame,
  PersonStanding,
  Zap,
  TrendingUp,
  Users,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export default function TrainingPrograms() {
  return (
    <section id="programs" className="section-dark py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Our Programs"
          title="Train Smarter. Achieve More."
          subtitle="Six elite programs engineered for real results — each one designed by expert coaches with a proven methodology."
          dark
          className="mb-16 lg:mb-20"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {PROGRAMS.map((program) => {
            const Icon = iconMap[program.icon] ?? Dumbbell;
            return (
              <motion.div
                key={program.id}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group relative rounded-2xl overflow-hidden cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Badge on image */}
                  {program.badge && (
                    <div className="absolute top-3 right-3">
                      <Badge variant="default" className="text-[10px] font-bold">
                        {program.badge}
                      </Badge>
                    </div>
                  )}

                  {/* Icon */}
                  <div className="absolute bottom-3 left-4">
                    <div className="w-10 h-10 rounded-xl bg-forest/80 backdrop-blur-sm border border-forest flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="glass-card p-5 border-t-0 rounded-b-2xl">
                  <h3 className="font-display font-bold text-white text-xl mb-2 group-hover:text-[#7dffb8] transition-colors duration-300">
                    {program.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-4">
                    {program.description}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2 flex-wrap">
                      <span className="text-[11px] font-semibold text-white/50 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
                        {program.sessions}
                      </span>
                      <span className="text-[11px] font-semibold text-white/50 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
                        {program.level}
                      </span>
                    </div>
                    <span className="flex items-center gap-1 text-forest text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Learn more <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
