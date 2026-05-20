"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TESTIMONIALS } from "@/lib/constants";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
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

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <Star
          key={i}
          className="w-4 h-4 fill-amber-400 text-amber-400"
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="bg-pale-sage py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Member Stories"
          title="Real People. Real Transformations."
          subtitle="Don't take our word for it. Hear from the members who've changed their lives at Prism Fitness Club."
          dark={false}
          className="mb-16 lg:mb-20"
        />

        {/* Desktop 2x2 grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="hidden sm:grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {TESTIMONIALS.map((t) => (
            <motion.div
              key={t.name}
              variants={cardVariants}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="bg-white rounded-2xl p-7 shadow-sm border border-forest/10 hover:border-forest/20 hover:shadow-card-hover transition-all duration-300"
            >
              {/* Quote icon */}
              <div className="flex items-start justify-between mb-5">
                <StarRating count={t.rating} />
                <Quote className="w-8 h-8 text-forest/15 fill-forest/10 flex-shrink-0" />
              </div>

              {/* Text */}
              <p className="font-display italic text-charcoal/80 text-[1.0625rem] leading-relaxed mb-6">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-5 border-t border-forest/8">
                <div className="relative w-11 h-11 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-forest/20">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    className="object-cover"
                    sizes="44px"
                  />
                </div>
                <div>
                  <p className="font-semibold text-charcoal text-sm">{t.name}</p>
                  <p className="text-charcoal/45 text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile scroll carousel */}
        <div className="sm:hidden flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory -mx-4 px-4">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="flex-none w-[85vw] snap-start bg-white rounded-2xl p-6 shadow-sm border border-forest/10"
            >
              <div className="flex items-start justify-between mb-4">
                <StarRating count={t.rating} />
                <Quote className="w-7 h-7 text-forest/15 fill-forest/10 flex-shrink-0" />
              </div>
              <p className="font-display italic text-charcoal/80 text-sm leading-relaxed mb-5">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-forest/8">
                <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-forest/20">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <div>
                  <p className="font-semibold text-charcoal text-sm">{t.name}</p>
                  <p className="text-charcoal/45 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
