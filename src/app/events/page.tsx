"use client";

import React from "react";
import { motion } from "motion/react";
import { EyebrowTag } from "@/components/EyebrowTag";
import { EventCard, ALL_EVENTS } from "@/components/EventCard";
import { SPRING_SNAPPY } from "@/lib/motion";

export default function EventsPage() {
  return (
    <div className="w-full overflow-x-clip">
      {/* Header Intro (White) */}
      <section className="w-full bg-white pt-[150px] md:pt-[180px] pb-20 px-6 md:px-10">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row md:items-start justify-between gap-8">
          <EyebrowTag label="Events" variant="orange" />
          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING_SNAPPY}
            className="type-h2 text-[#1D1707] editorial-indent max-w-[580px]"
          >
            Upcoming Events For Women To Learn, Meet And Grow.
          </motion.h2>
        </div>
      </section>

      {/* Events Grid (Warm Cream) */}
      <section className="w-full bg-[#FEFAEF] py-20 md:py-28 px-6 md:px-10">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALL_EVENTS.map((ev, idx) => (
            <EventCard key={ev.title} event={ev} index={idx} />
          ))}
        </div>
      </section>
    </div>
  );
}
