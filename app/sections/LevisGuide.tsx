"use client";

import { motion } from "framer-motion";
import { Check, X, AlertCircle } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

const eras = [
  {
    name: "1950s–1960s",
    period: "The Golden Era",
    description: "Big E red tab, hidden rivets, leather patch. The most sought-after vintage Levi's.",
    details: [
      { label: "Tab", value: "Red with BIG E", good: true },
      { label: "Rivets", value: "Hidden back pocket", good: true },
      { label: "Patch", value: "Leather, two-horse", good: true },
      { label: "Arcuate", value: "Double-needle stitching", good: true },
    ],
    price: "$800–$3,000+",
    rarity: "Very Rare",
  },
  {
    name: "1970s–1980s",
    period: "The Transition",
    description: "Small e tab, paper patch, care tags introduced. Quality still high, more accessible.",
    details: [
      { label: "Tab", value: "Red with small e", good: true },
      { label: "Rivets", value: "Visible, copper", good: true },
      { label: "Patch", value: "Paper, two-horse", good: true },
      { label: "Care Tag", value: "Present on later pairs", good: null },
    ],
    price: "$150–$500",
    rarity: "Uncommon",
  },
  {
    name: "1990s–2000s",
    period: "Modern Vintage",
    description: "Made in USA until '03. Care tags standard. Still collectible, easier entry point.",
    details: [
      { label: "Tab", value: "Red or orange", good: null },
      { label: "Rivets", value: "Visible, often stamped", good: null },
      { label: "Patch", value: "Paper, various designs", good: null },
      { label: "Origin", value: "USA until 2003", good: true },
    ],
    price: "$80–$200",
    rarity: "Common",
  },
];

const redFlags = [
  { issue: "Modern hardware", description: "Flat buttons, wrong rivet style" },
  { issue: "Incorrect tags", description: "Wrong fonts, spacing, or placement" },
  { issue: "Suspicious wear", description: "Artificial distressing, fake fades" },
  { issue: "Wrong stitching", description: "Single-needle where double should be" },
];

export default function LevisGuide() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-12"
    >
      {/* Header */}
      <motion.section variants={itemVariants} className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent/10 text-accent rounded-full text-caption font-medium">
          <span>Authentication</span>
        </div>
        
        <h1 className="text-display text-foreground">Levi&apos;s Guide</h1>
        
        <p className="text-body text-muted-foreground max-w-md leading-relaxed">
          Three eras of Levi&apos;s 501s, with the key details that separate authentic vintage from reproductions.
        </p>
      </motion.section>

      {/* Eras */}
      <motion.section variants={itemVariants} className="space-y-6">
        <h2 className="text-headline text-foreground">The Eras</h2>

        <div className="space-y-4">
          {eras.map((era, index) => (
            <motion.div
              key={era.name}
              variants={itemVariants}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="bg-card border border-border rounded-lg overflow-hidden card-hover"
            >
              <div className="p-5 space-y-4">
                {/* Era Header */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-title text-foreground">{era.name}</h3>
                      <span className={`text-caption px-2 py-0.5 rounded-full ${
                        era.rarity === "Very Rare" ? "bg-accent/10 text-accent" :
                        era.rarity === "Uncommon" ? "bg-yellow-100 text-yellow-700" :
                        "bg-muted text-muted-foreground"
                      }`}>
                        {era.rarity}
                      </span>
                    </div>
                    <p className="text-small text-accent font-medium">{era.period}</p>
                  </div>
                  <span className="text-data text-muted-foreground whitespace-nowrap">
                    {era.price}
                  </span>
                </div>

                <p className="text-small text-muted-foreground leading-relaxed">
                  {era.description}
                </p>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border">
                  {era.details.map((detail) => (
                    <div key={detail.label} className="flex items-center gap-2">
                      {detail.good === true && <Check className="w-3.5 h-3.5 text-green-600" />}
                      {detail.good === false && <X className="w-3.5 h-3.5 text-red-500" />}
                      {detail.good === null && <div className="w-3.5 h-3.5 rounded-full border-2 border-muted-foreground/30" />}
                      <div>
                        <span className="text-caption text-muted-foreground">{detail.label}</span>
                        <span className="text-small text-foreground block">{detail.value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Authentication Checklist */}
      <motion.section variants={itemVariants} className="space-y-4">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-accent" />
          <h2 className="text-title text-foreground">Red Flags</h2>
        </div>
        
        <div className="bg-muted rounded-lg border border-border p-5">
          <div className="space-y-4">
            {redFlags.map((flag, index) => (
              <div key={flag.issue} className="flex items-start gap-3">
                <X className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-small text-foreground font-medium">{flag.issue}</span>
                  <span className="text-small text-muted-foreground block">{flag.description}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Pro Tip */}
      <motion.section variants={itemVariants}>
        <div className="p-5 border-l-2 border-accent bg-accent/5">
          <p className="text-small text-foreground">
            <span className="font-medium">Pro tip:</span>{" "}
            <span className="text-muted-foreground">
              Always check the rivet backs. Authentic vintage Levi&apos;s have specific stamping patterns 
              that are difficult to replicate. When in doubt, consult a specialist before high-value purchases.
            </span>
          </p>
        </div>
      </motion.section>
    </motion.div>
  );
}
