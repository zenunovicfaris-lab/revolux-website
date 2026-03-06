"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, Star } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.6], ["0%", "-10%"]);

  return (
    <section
      id="pocetna"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-revolux-black"
    >
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: bgY }}
      >
        {/* Gradient base — replace src with real image when available */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 80% 80% at 70% 50%, rgba(12, 51, 124, 0.25) 0%, transparent 60%),
              radial-gradient(ellipse 60% 60% at 20% 80%, rgba(12, 51, 124, 0.15) 0%, transparent 50%),
              linear-gradient(135deg, #050810 0%, #0a0f1e 40%, #0d1529 70%, #060a14 100%)
            `,
          }}
        />

        {/* Architectural grid lines */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />

        {/* Glowing orbs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, #0C337C 0%, transparent 70%)" }}
        />
        <div className="absolute bottom-1/3 left-1/5 w-64 h-64 rounded-full opacity-15 blur-3xl"
          style={{ background: "radial-gradient(circle, #1a4a9e 0%, transparent 70%)" }}
        />
      </motion.div>

      {/* Dark overlay */}
      <div className="absolute inset-0 z-[1] hero-gradient" />

      {/* Main Content */}
      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-24 text-center"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-8"
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase border border-revolux-blue/40 bg-revolux-blue/10 text-revolux-blue backdrop-blur-sm animate-glow-pulse">
              <Star size={10} fill="currentColor" />
              Inovacija. Izolacija. Dizajn.
              <Star size={10} fill="currentColor" />
            </span>
          </motion.div>

          {/* H1 */}
          <motion.div variants={itemVariants} className="space-y-2">
            <h1 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black leading-[0.9] tracking-tight">
              <span className="block text-white">Nova dimenzija</span>
              <span
                className="block"
                style={{
                  background: "linear-gradient(135deg, #0C337C 0%, #4a7fd4 50%, #0C337C 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  filter: "drop-shadow(0 0 30px rgba(12, 51, 124, 0.6))",
                }}
              >
                vašeg doma.
              </span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-base md:text-lg text-white/60 leading-relaxed font-light"
          >
            Premium PVC i ALU stolarija za savršenu toplotnu izolaciju i
            besprijekoran estetski doživljaj. Svaki prozor, svaka vrata &mdash;
            izrađeni s preciznošću koja traje desetljećima.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <motion.a
              href="#proizvodi"
              className="group flex items-center gap-3 px-8 py-4 bg-revolux-blue text-white font-semibold rounded-2xl text-sm tracking-wide transition-all duration-300"
              whileHover={{
                scale: 1.05,
                boxShadow:
                  "0 0 30px rgba(12, 51, 124, 0.6), 0 20px 60px rgba(12, 51, 124, 0.3)",
              }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2 }}
            >
              Istraži Proizvode
              <motion.span
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                <ArrowRight size={16} />
              </motion.span>
            </motion.a>

            <motion.a
              href="#kontakt"
              className="group flex items-center gap-3 px-8 py-4 text-white font-semibold rounded-2xl text-sm tracking-wide border border-white/20 backdrop-blur-md bg-white/5 hover:bg-white/10 hover:border-white/40 transition-all duration-300"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2 }}
            >
              Kontaktirajte Nas
              <ArrowRight size={16} className="opacity-50 group-hover:opacity-100 transition-opacity" />
            </motion.a>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-8 md:gap-12 mt-4"
          >
            {[
              { value: "10+", label: "Godina iskustva" },
              { value: "500+", label: "Zadovoljnih klijenata" },
              { value: "100%", label: "Zadovoljstvo" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-black text-white">
                  {stat.value}
                </div>
                <div className="text-xs text-white/40 font-medium mt-0.5 tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer group"
        onClick={() => {
          document.querySelector("#o-nama")?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <span className="text-[10px] text-white/30 tracking-[0.3em] uppercase font-medium group-hover:text-white/50 transition-colors">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-revolux-blue/60 transition-colors"
        >
          <ChevronDown size={14} className="text-white/50 group-hover:text-revolux-blue transition-colors" />
        </motion.div>
      </motion.div>
    </section>
  );
}
