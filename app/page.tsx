"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { BookOpen, ShoppingBag, MapPin, ChevronDown } from "lucide-react";
import Overview from "./sections/Overview";
import LevisGuide from "./sections/LevisGuide";
import Military from "./sections/Military";
import Tokyo from "./sections/Tokyo";

type Section = "overview" | "levis" | "military" | "tokyo";

const sections: { id: Section; label: string; icon: React.ReactNode }[] = [
  { id: "overview", label: "Overview", icon: <BookOpen className="w-5 h-5" /> },
  { id: "levis", label: "Levi's", icon: <ShoppingBag className="w-5 h-5" /> },
  { id: "military", label: "Military", icon: <ChevronDown className="w-5 h-5" /> },
  { id: "tokyo", label: "Tokyo", icon: <MapPin className="w-5 h-5" /> },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState<Section>("overview");
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Handle scroll to show/hide nav
  if (typeof window !== "undefined") {
    window.addEventListener("scroll", () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsNavVisible(false);
      } else {
        setIsNavVisible(true);
      }
      setLastScrollY(currentScrollY);
    });
  }

  const renderSection = () => {
    switch (activeSection) {
      case "overview":
        return <Overview />;
      case "levis":
        return <LevisGuide />;
      case "military":
        return <Military />;
      case "tokyo":
        return <Tokyo />;
      default:
        return <Overview />;
    }
  };

  return (
    <main className="min-h-screen pb-24 md:pb-8">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-accent rounded-sm flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-sm">G</span>
              </div>
              <div>
                <h1 className="text-title text-foreground">GRAIL</h1>
                <p className="text-caption text-muted-foreground">Field Manual v0.4</p>
              </div>
            </div>
            <div className="text-data text-muted-foreground hidden sm:block">
              {new Date().toLocaleDateString("en-US", {
                month: "short",
                year: "numeric",
              })}
            </div>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {renderSection()}
        </motion.div>
      </div>

      {/* Desktop Sidebar Navigation */}
      <nav className="hidden md:block fixed left-0 top-1/2 -translate-y-1/2 pl-6 lg:pl-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          className="space-y-1"
        >
          {sections.map((section, index) => (
            <motion.button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.3 + index * 0.05, ease: "easeOut" }}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-md text-small transition-all duration-250 ease-smooth w-full text-left ${
                activeSection === section.id
                  ? "bg-accent text-accent-foreground shadow-soft"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {section.icon}
              <span className="font-medium">{section.label}</span>
            </motion.button>
          ))}
        </motion.div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <motion.nav
        initial={{ y: 100 }}
        animate={{ y: isNavVisible ? 0 : 100 }}
        transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
        className="md:hidden fixed bottom-0 left-0 right-0 bg-background/98 backdrop-blur-md border-t border-border pb-safe z-50"
      >
        <div className="flex items-center justify-around px-2 py-2">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-md transition-all duration-200 ease-smooth touch-target ${
                activeSection === section.id
                  ? "text-accent"
                  : "text-muted-foreground"
              }`}
            >
              {section.icon}
              <span className="text-caption font-medium">{section.label}</span>
            </button>
          ))}
        </div>
      </motion.nav>
    </main>
  );
}
