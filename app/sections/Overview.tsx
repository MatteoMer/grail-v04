"use client";

import { motion } from "framer-motion";
import { Compass, BookOpen, ArrowRight } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

export default function Overview() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-12"
    >
      {/* Hero Section */}
      <motion.section variants={itemVariants} className="space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent/10 text-accent rounded-full text-caption font-medium">
          <Compass className="w-3.5 h-3.5" />
          <span>Field Manual</span>
        </div>
        
        <h1 className="text-display text-foreground max-w-lg">
          A curated guide to vintage clothing
        </h1>
        
        <p className="text-body text-muted-foreground max-w-md leading-relaxed">
          GRAIL is a living reference for collectors, enthusiasts, and curious newcomers. 
          Authentication guides, historical context, and handpicked destinations.
        </p>
      </motion.section>

      {/* What's Inside */}
      <motion.section variants={itemVariants} className="space-y-6">
        <div className="flex items-center gap-3">
          <BookOpen className="w-5 h-5 text-accent" />
          <h2 className="text-headline text-foreground">What&apos;s Inside</h2>
        </div>

        <div className="grid gap-4">
          {[
            {
              title: "Levi's Authentication",
              description: "Three eras of denim history with telltale signs for spotting authentic vintage.",
              count: "3 Eras",
            },
            {
              title: "Military Surplus",
              description: "M-65 field jackets, jungle fatigues, and the patterns that defined generations.",
              count: "5 Patterns",
            },
            {
              title: "Tokyo Store Guide",
              description: "Eight curated shops across three neighborhoods, with practical visiting tips.",
              count: "8 Stores",
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              variants={itemVariants}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="group p-5 bg-card border border-border rounded-lg card-hover cursor-pointer"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <h3 className="text-title text-foreground group-hover:text-accent transition-colors duration-200">
                      {item.title}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
                  </div>
                  <p className="text-small text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <span className="text-data text-accent whitespace-nowrap">
                  {item.count}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Philosophy */}
      <motion.section variants={itemVariants} className="space-y-4">
        <h2 className="text-title text-foreground">The Philosophy</h2>
        <div className="p-6 bg-muted rounded-lg border border-border">
          <blockquote className="text-body text-foreground leading-relaxed italic">
            &ldquo;The best vintage pieces tell a story. Our job is to learn how to read them.&rdquo;
          </blockquote>
          <div className="mt-4 flex items-center gap-2 text-small text-muted-foreground">
            <span className="w-6 h-px bg-accent"></span>
            <span>GRAIL Editorial</span>
          </div>
        </div>
      </motion.section>

      {/* Stats */}
      <motion.section variants={itemVariants}>
        <div className="grid grid-cols-3 gap-4 py-6 border-t border-border">
          {[
            { value: "50+", label: "Items documented" },
            { value: "8", label: "Tokyo stores" },
            { value: "3", label: "Neighborhoods" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-headline text-accent">{stat.value}</div>
              <div className="text-caption text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </motion.section>
    </motion.div>
  );
}
