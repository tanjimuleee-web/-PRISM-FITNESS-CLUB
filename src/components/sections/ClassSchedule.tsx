"use client";

import { useState, useMemo } from "react";
import { Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeIn } from "@/components/ui/FadeIn";
import { SCHEDULE, DAYS } from "@/lib/constants";
import { cn } from "@/lib/utils";

function SpotsBadge({ spots }: { spots: number }) {
  const color =
    spots > 10
      ? "text-emerald-600 bg-emerald-50 border-emerald-200"
      : spots > 4
      ? "text-amber-600 bg-amber-50 border-amber-200"
      : "text-red-600 bg-red-50 border-red-200";

  return (
    <span className={cn("text-[11px] font-bold px-2.5 py-0.5 rounded-full border", color)}>
      {spots} spots
    </span>
  );
}

export default function ClassSchedule() {
  const [activeDay, setActiveDay] = useState<string>("All");

  const filters = ["All", ...DAYS];

  const filtered = useMemo(
    () =>
      activeDay === "All"
        ? SCHEDULE
        : SCHEDULE.filter((s) => s.day === activeDay),
    [activeDay]
  );

  return (
    <section id="schedule" className="bg-pale-sage py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Weekly Schedule"
          title="Find Your Perfect Class"
          subtitle="Browse our full weekly lineup of classes led by world-class trainers. Every session designed to challenge and elevate."
          dark={false}
          className="mb-12"
        />

        {/* Day filters */}
        <FadeIn delay={0.3}>
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            {filters.map((day) => (
              <Button
                key={day}
                size="sm"
                variant={activeDay === day ? "default" : "outline-dark"}
                onClick={() => setActiveDay(day)}
                className="rounded-full text-xs font-semibold"
              >
                {day}
              </Button>
            ))}
          </div>
        </FadeIn>

        {/* Table */}
        <FadeIn delay={0.4}>
          <div className="relative rounded-2xl shadow-card-glass overflow-hidden border border-forest/10">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead>
                  <tr className="bg-forest text-white">
                    <th className="text-left px-5 py-4 text-xs font-bold tracking-[0.12em] uppercase">
                      Day
                    </th>
                    <th className="text-left px-5 py-4 text-xs font-bold tracking-[0.12em] uppercase">
                      Time
                    </th>
                    <th className="text-left px-5 py-4 text-xs font-bold tracking-[0.12em] uppercase">
                      Class
                    </th>
                    <th className="text-left px-5 py-4 text-xs font-bold tracking-[0.12em] uppercase">
                      Trainer
                    </th>
                    <th className="text-left px-5 py-4 text-xs font-bold tracking-[0.12em] uppercase">
                      Duration
                    </th>
                    <th className="text-left px-5 py-4 text-xs font-bold tracking-[0.12em] uppercase">
                      Availability
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-pale-sage">
                  {filtered.map((row, idx) => (
                    <tr
                      key={idx}
                      className="hover:bg-pale-sage/70 transition-colors duration-150 group"
                    >
                      <td className="px-5 py-4">
                        <span className="text-xs font-bold text-forest bg-forest/10 px-2.5 py-1 rounded-full">
                          {row.day}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5 text-charcoal font-medium text-sm">
                          <Clock className="w-3.5 h-3.5 text-sage" />
                          {row.time}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="font-display font-semibold text-charcoal text-sm group-hover:text-forest transition-colors">
                          {row.className}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-charcoal/70 text-sm">
                        {row.trainer}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5 text-charcoal/60 text-sm">
                          <Clock className="w-3 h-3" />
                          {row.duration}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <SpotsBadge spots={row.spots} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filtered.length === 0 && (
              <div className="bg-white py-12 text-center text-charcoal/40">
                No classes scheduled for {activeDay}.
              </div>
            )}
          </div>
        </FadeIn>

        {/* CTA */}
        <FadeIn delay={0.5}>
          <div className="text-center mt-8">
            <p className="text-charcoal/50 text-sm mb-3">
              All classes included with Monthly & Elite memberships
            </p>
            <Button variant="outline-dark" asChild>
              <a href="#pricing">View Membership Plans</a>
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
