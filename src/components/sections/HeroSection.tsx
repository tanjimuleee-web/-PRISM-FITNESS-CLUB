"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, ChevronDown, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.4,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[700px] max-h-[1000px] overflow-hidden flex items-center">
      {/* Background Image */}
      <Image
        src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=85"
        alt="Premium gym training facility"
        fill
        priority
        quality={90}
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay" />

      {/* Subtle green bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0a1a10]/80 to-transparent" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 bg-forest/40 border border-forest/60 text-[#7dffb8] text-xs font-bold tracking-[0.18em] uppercase px-4 py-2 rounded-full backdrop-blur-sm mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7dffb8] animate-pulse" />
              Premium Fitness Experience
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-black text-white leading-[1.0] tracking-tight text-balance mb-6"
            style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)" }}
          >
            Transform Your Body,{" "}
            <span className="text-gradient-green italic">Elevate</span>{" "}
            Your Life.
          </motion.h1>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-white/75 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl"
          >
            Elite training programs, world-class coaches, and a community that
            pushes you beyond what you thought possible. Your transformation
            starts here.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 items-center"
          >
            <Button size="xl" asChild className="group">
              <a href="#pricing">
                Join Now
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button size="xl" variant="outline" asChild className="group">
              <a href="#programs">
                <Play className="w-4 h-4 fill-current" />
                View Programs
              </a>
            </Button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={itemVariants}
            className="mt-14 flex flex-wrap gap-8"
          >
            {[
              { value: "2,400+", label: "Active Members" },
              { value: "98%", label: "Satisfaction Rate" },
              { value: "15+", label: "Expert Trainers" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-display font-bold text-2xl text-white">
                  {stat.value}
                </span>
                <span className="text-white/50 text-sm">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5">
        <span className="text-white/40 text-xs font-medium tracking-[0.15em] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-white/40" />
        </motion.div>
      </div>
    </section>
  );
}
