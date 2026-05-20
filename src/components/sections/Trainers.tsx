"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Instagram, Twitter, Linkedin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TRAINERS } from "@/lib/constants";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export default function Trainers() {
  return (
    <section id="trainers" className="section-dark py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Expert Coaches"
          title="Meet the Trainers Who Will Transform You"
          subtitle="Our world-class coaching team brings decades of combined expertise across every discipline. Your success is their mission."
          dark
          className="mb-16 lg:mb-20"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {TRAINERS.map((trainer) => (
            <motion.div
              key={trainer.name}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className="glass-card rounded-2xl overflow-hidden group"
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                {/* Bottom gradient */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/70 to-transparent" />

                {/* Name overlay on image */}
                <div className="absolute bottom-4 left-5 right-5">
                  <h3 className="font-display font-bold text-white text-2xl leading-tight">
                    {trainer.name}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <Badge variant="secondary" className="mb-4 text-xs">
                  {trainer.specialty}
                </Badge>

                <p className="text-white/60 text-sm leading-relaxed mb-5">
                  {trainer.bio}
                </p>

                {/* Certifications */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {trainer.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="text-[10px] font-semibold text-white/40 border border-white/10 px-2 py-0.5 rounded-full"
                    >
                      {cert}
                    </span>
                  ))}
                </div>

                {/* Social */}
                <div className="flex gap-3 pt-4 border-t border-white/10">
                  <a
                    href={trainer.social.instagram}
                    className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-[#E1306C] hover:bg-white/10 hover:border-[#E1306C]/30 transition-all duration-200"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={trainer.social.twitter}
                    className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-[#1DA1F2] hover:bg-white/10 hover:border-[#1DA1F2]/30 transition-all duration-200"
                    aria-label="Twitter"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                  <a
                    href={trainer.social.linkedin}
                    className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-[#0077B5] hover:bg-white/10 hover:border-[#0077B5]/30 transition-all duration-200"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
