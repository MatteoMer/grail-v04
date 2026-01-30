"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Train, ExternalLink, Phone, Globe } from "lucide-react";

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

const neighborhoods = [
  {
    name: "Shimokitazawa",
    description: "Tokyo's vintage heart. Dense with shops, cafes, and a relaxed creative vibe.",
    access: "Odakyu Line or Keio Inokashira Line from Shibuya (5–7 min)",
    vibe: "Bohemian, youthful, affordable",
  },
  {
    name: "Harajuku / Omotesando",
    description: "High-end vintage alongside contemporary fashion. Higher prices, higher quality.",
    access: "JR Yamanote Line to Harajuku or Ginza/Hanzomon/Oedo Line to Omotesando",
    vibe: "Trend-conscious, curated, premium",
  },
  {
    name: "Koenji",
    description: "Punk and subculture roots. Less polished than Shimokitazawa, more edge.",
    access: "JR Chuo Line from Shinjuku (10 min)",
    vibe: "Alternative, gritty, authentic",
  },
];

const stores = [
  {
    name: "Flamingo",
    neighborhood: "Shimokitazawa",
    specialty: "American casual, 60s–90s",
    price: "¥¥",
    hours: "12:00–20:00",
    closed: "Wednesday",
    note: "Multiple locations in Shimokita, well-organized by era",
  },
  {
    name: "New York Joe Exchange",
    neighborhood: "Shimokitazawa",
    specialty: "Buy/sell/trade, eclectic mix",
    price: "¥",
    hours: "12:00–20:00",
    closed: "Irregular",
    note: "Unique exchange system, often crowded",
  },
  {
    name: "Chicago",
    neighborhood: "Shimokitazawa / Harajuku",
    specialty: "Denim, workwear, band tees",
    price: "¥¥",
    hours: "11:00–20:00",
    closed: "None",
    note: "Massive selection, multiple floors",
  },
  {
    name: "Haight & Ashbury",
    neighborhood: "Shimokitazawa",
    specialty: "Psychedelic, 60s–70s hippie",
    price: "¥¥¥",
    hours: "13:00–20:00",
    closed: "Thursday",
    note: "Curated 60s–70s pieces, collector grade",
  },
  {
    name: "BerBerJin",
    neighborhood: "Harajuku",
    specialty: "Denim, military, rockabilly",
    price: "¥¥¥",
    hours: "11:00–20:00",
    closed: "None",
    note: "World-famous denim selection, serious prices",
  },
  {
    name: "Pigsty",
    neighborhood: "Harajuku",
    specialty: "Leather, motorcycle gear",
    price: "¥¥¥¥",
    hours: "12:00–20:00",
    closed: "Wednesday",
    note: "Exceptional vintage leather jackets",
  },
  {
    name: "Fried Chicken",
    neighborhood: "Koenji",
    specialty: "Military, workwear",
    price: "¥¥",
    hours: "14:00–21:00",
    closed: "Monday",
    note: "Punk-adjacent vibe, solid M-65 selection",
  },
  {
    name: "General Research",
    neighborhood: "Koenji",
    specialty: "Surplus, outdoor gear",
    price: "¥¥",
    hours: "13:00–20:00",
    closed: "Wednesday",
    note: "Military and outdoor, good for layering pieces",
  },
];

const practicalTips = [
  { icon: <Train className="w-4 h-4" />, tip: "Get a Suica/Pasmo card for easy transit" },
  { icon: <Clock className="w-4 h-4" />, tip: "Most shops open after noon; plan afternoons" },
  { icon: <MapPin className="w-4 h-4" />, tip: "Addresses are tricky; use Google Maps or Maps.me" },
  { icon: <Globe className="w-4 h-4" />, tip: "Cash still king; many places don&apos;t take cards" },
];

export default function Tokyo() {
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
          <MapPin className="w-3.5 h-3.5" />
          <span>Destination Guide</span>
        </div>
        
        <h1 className="text-display text-foreground">Tokyo</h1>
        
        <p className="text-body text-muted-foreground max-w-md leading-relaxed">
          Three neighborhoods, eight curated stores. Everything you need for a focused vintage hunt.
        </p>
      </motion.section>

      {/* Neighborhoods */}
      <motion.section variants={itemVariants} className="space-y-6">
        <h2 className="text-headline text-foreground">Neighborhoods</h2>

        <div className="space-y-4">
          {neighborhoods.map((hood) => (
            <motion.div
              key={hood.name}
              variants={itemVariants}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="bg-card border border-border rounded-lg p-5 card-hover"
            >
              <h3 className="text-title text-foreground mb-2">{hood.name}</h3>
              <p className="text-small text-muted-foreground mb-3 leading-relaxed">
                {hood.description}
              </p>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <Train className="w-3.5 h-3.5 text-accent mt-1 flex-shrink-0" />
                  <span className="text-small text-foreground">{hood.access}</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-accent mt-1 flex-shrink-0" />
                  <span className="text-small text-foreground">{hood.vibe}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Store List */}
      <motion.section variants={itemVariants} className="space-y-6">
        <h2 className="text-headline text-foreground">Store Guide</h2>

        <div className="space-y-3">
          {stores.map((store, index) => (
            <motion.div
              key={store.name}
              variants={itemVariants}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="bg-card border border-border rounded-lg p-4 card-hover"
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <div>
                  <h3 className="text-title text-foreground">{store.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-data text-accent">{store.neighborhood}</span>
                    <span className="text-caption text-muted-foreground">·</span>
                    <span className="text-caption text-muted-foreground">{store.price}</span>
                  </div>
                </div>
              </div>

              <p className="text-small text-muted-foreground mb-3">
                {store.specialty}
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-caption text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3 h-3" />
                  <span>{store.hours}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-muted-foreground/50">Closed:</span>
                  <span>{store.closed}</span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-border">
                <p className="text-caption text-foreground">
                  <span className="text-muted-foreground">Note: </span>
                  {store.note}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Practical Tips */}
      <motion.section variants={itemVariants} className="space-y-4">
        <h2 className="text-title text-foreground">Practical Tips</h2>
        
        <div className="bg-muted rounded-lg border border-border p-5">
          <div className="grid gap-3">
            {practicalTips.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-md bg-background flex items-center justify-center text-accent">
                  {item.icon}
                </div>
                <span className="text-small text-foreground">{item.tip}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Best Times */}
      <motion.section variants={itemVariants}>
        <div className="p-5 border-l-2 border-accent bg-accent/5">
          <p className="text-small text-foreground">
            <span className="font-medium">When to visit:</span>{" "}
            <span className="text-muted-foreground">
              Weekday afternoons offer the best experience — fewer crowds, more attentive staff. 
              Avoid weekends in Harajuku unless you enjoy the energy. Golden Week (late April/early May) 
              and New Year mean many shops close entirely.
            </span>
          </p>
        </div>
      </motion.section>
    </motion.div>
  );
}
