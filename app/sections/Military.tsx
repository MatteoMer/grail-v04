"use client";

import { motion } from "framer-motion";
import { Shield, ChevronRight } from "lucide-react";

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

const patterns = [
  {
    name: "M-65 Field Jacket",
    era: "1965–2009",
    description: "The definitive Vietnam-era field jacket. Olive green sateen cotton, concealed hood, brass zipper.",
    details: [
      { label: "Material", value: "50/50 NyCo sateen" },
      { label: "Colors", value: "OG-107, Woodland" },
      { label: "Key Feature", value: "Concealed hood in collar" },
      { label: "Era Marker", value: "DSA/ DLA contract numbers" },
    ],
    maker: "Alpha Industries, Propper",
  },
  {
    name: "Jungle Fatigues (TCU)",
    era: "1963–1980s",
    description: "Tropical Combat Uniform with slanted chest pockets. Ripstop poplin in ERDL and later Woodland.",
    details: [
      { label: "Material", value: "Cotton poplin, ripstop" },
      { label: "Pockets", value: "Slanted chest, straight thigh" },
      { label: "Era", value: "Early: ERDL, Late: Woodland" },
      { label: "Fit", value: "Loose, designed for tropics" },
    ],
    maker: "Various US contractors",
  },
  {
    name: "M-51 Field Jacket",
    era: "1951–1965",
    description: "Predecessor to the M-65. Korean War classic with button front and detachable liner.",
    details: [
      { label: "Material", value: "8.5oz sateen" },
      { label: "Closure", value: "Buttons + zipper" },
      { label: "Liner", value: "Button-in quilted" },
      { label: "Color", value: "OG-107 only" },
    ],
    maker: "US Army Quartermaster",
  },
  {
    name: "ERDL Pattern",
    era: "1967–1980s",
    description: "Engineer Research & Development Laboratories. The original US woodland camo, lowland and highland variants.",
    details: [
      { label: "Variants", value: "Lowland (brown), Highland (black)" },
      { label: "Scale", value: "Smaller than M81 Woodland" },
      { label: "Usage", value: "SF, Marines, LRRPs" },
      { label: "Base", value: "Green dominant" },
    ],
    maker: "ERDL",
  },
  {
    name: "M-43 Field Jacket",
    era: "1943–1950s",
    description: "WWII classic that set the standard. Heavy cotton sateen with distinctive button cuffs.",
    details: [
      { label: "Material", value: "Heavy cotton sateen" },
      { label: "Pockets", value: "Two large chest" },
      { label: "Lining", value: "Wool detachable" },
      { label: "Hardware", value: "Buttons, no zipper" },
    ],
    maker: "WWII-era contractors",
  },
];

const sizingTips = [
  "Military sizing runs large by design — meant to layer over uniforms",
  "Chest measurements are the key spec; measure a jacket you own",
  "Vintage often shrank; size up if between sizes",
  "M-65s look best slightly oversized with the waist cinched",
];

export default function Military() {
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
          <Shield className="w-3.5 h-3.5" />
          <span>Military Surplus</span>
        </div>
        
        <h1 className="text-display text-foreground">Military</h1>
        
        <p className="text-body text-muted-foreground max-w-md leading-relaxed">
          From Vietnam to the Cold War, military jackets have defined workwear style. 
          Here are the patterns worth knowing.
        </p>
      </motion.section>

      {/* Patterns */}
      <motion.section variants={itemVariants} className="space-y-6">
        <h2 className="text-headline text-foreground">Key Patterns</h2>

        <div className="space-y-4">
          {patterns.map((pattern, index) => (
            <motion.div
              key={pattern.name}
              variants={itemVariants}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="bg-card border border-border rounded-lg overflow-hidden card-hover"
            >
              <div className="p-5 space-y-4">
                {/* Pattern Header */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-title text-foreground">{pattern.name}</h3>
                    <p className="text-data text-accent mt-1">{pattern.era}</p>
                  </div>
                </div>

                <p className="text-small text-muted-foreground leading-relaxed">
                  {pattern.description}
                </p>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-x-4 gap-y-3 pt-3 border-t border-border">
                  {pattern.details.map((detail) => (
                    <div key={detail.label}>
                      <span className="text-caption text-muted-foreground block">{detail.label}</span>
                      <span className="text-small text-foreground">{detail.value}</span>
                    </div>
                  ))}
                </div>

                {/* Maker Tag */}
                <div className="flex items-center gap-2 pt-2">
                  <span className="text-caption text-muted-foreground">Primary makers:</span>
                  <span className="text-small text-foreground">{pattern.maker}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Sizing Guide */}
      <motion.section variants={itemVariants} className="space-y-4">
        <h2 className="text-title text-foreground">Sizing Notes</h2>
        
        <div className="bg-muted rounded-lg border border-border p-5">
          <ul className="space-y-3">
            {sizingTips.map((tip, index) => (
              <li key={index} className="flex items-start gap-3">
                <ChevronRight className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <span className="text-small text-foreground">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.section>

      {/* Care Tips */}
      <motion.section variants={itemVariants}>
        <div className="p-5 border-l-2 border-accent bg-accent/5">
          <p className="text-small text-foreground">
            <span className="font-medium">Care note:</span>{" "}
            <span className="text-muted-foreground">
              Vintage military cotton sateen softens beautifully with wear but can shrink if machine-dried. 
              Wash cold, hang dry. Avoid heavy detergents that strip the fabric&apos;s character.
            </span>
          </p>
        </div>
      </motion.section>
    </motion.div>
  );
}
