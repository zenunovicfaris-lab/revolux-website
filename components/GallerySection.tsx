"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useInView, LayoutGroup } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

type Category = "Sve" | "ALU Sistemi" | "PVC Sistemi" | "Vrata";

const CATEGORIES: Category[] = ["Sve", "ALU Sistemi", "PVC Sistemi", "Vrata"];

const galleryItems = [
  {
    id: 1,
    category: "ALU Sistemi" as Category,
    title: "Moderna ALU Stolarija",
    subtitle: "Živinice, 2024",
    tall: true,
    src: "/images/galerija/alu sistemi.jpg",
  },
  {
    id: 2,
    category: "PVC Sistemi" as Category,
    title: "Premium PVC Prozori",
    subtitle: "Tuzla, 2024",
    tall: false,
    src: "/images/galerija/pvc sistemi.jpg",
  },
  {
    id: 3,
    category: "Vrata" as Category,
    title: "Sigurnosna PVC Vrata",
    subtitle: "Živinice, 2023",
    tall: false,
    src: "/images/galerija/pvc-vrata.jpg",
  },
  {
    id: 4,
    category: "ALU Sistemi" as Category,
    title: "ALU Klizni Sistemi",
    subtitle: "Tuzla, 2023",
    tall: true,
    src: "/images/galerija/sistemi-alu.jpg",
  },
  {
    id: 5,
    category: "PVC Sistemi" as Category,
    title: "Energetski Efikasan PVC",
    subtitle: "Živinice, 2024",
    tall: false,
    src: "/images/galerija/sistemi-pvc.jpg",
  },
  {
    id: 6,
    category: "Vrata" as Category,
    title: "Ekskluzivna ALU Vrata",
    subtitle: "Lukavac, 2023",
    tall: false,
    src: "/images/galerija/vrata-alu.jpg",
  },
];

function GalleryCard({
  item,
}: {
  item: (typeof galleryItems)[number];
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.5, ease: EASE }}
      className={`relative overflow-hidden rounded-2xl cursor-pointer ${
        item.tall ? "row-span-2" : "row-span-1"
      }`}
      style={{ minHeight: item.tall ? "420px" : "200px" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Real image with scale on hover */}
      <motion.div
        className="absolute inset-0"
        animate={{ scale: hovered ? 1.06 : 1 }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        <Image
          src={item.src}
          alt={item.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          style={{ objectFit: "cover" }}
        />
      </motion.div>

      {/* Category tag */}
      <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-white/80 backdrop-blur-sm border border-white/40">
        <span className="text-[10px] font-bold tracking-widest text-revolux-blue uppercase">
          {item.category}
        </span>
      </div>

      {/* Hover overlay */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 z-10"
            style={{
              background:
                "linear-gradient(to top, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.4) 50%, transparent 100%)",
            }}
          />
        )}
      </AnimatePresence>

      {/* Text slide-up on hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            key="text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="absolute bottom-0 left-0 right-0 z-20 p-5"
          >
            <p className="text-white font-bold text-base leading-snug">
              {item.title}
            </p>
            <p className="text-white/50 text-xs mt-1 font-medium">
              {item.subtitle}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function GallerySection() {
  const [active, setActive] = useState<Category>("Sve");
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-80px" });

  const filtered =
    active === "Sve"
      ? galleryItems
      : galleryItems.filter((i) => i.category === active);

  return (
    <section
      id="galerija"
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-0 w-full h-px opacity-10"
          style={{
            background:
              "linear-gradient(90deg, transparent, #0C337C 30%, #0C337C 70%, transparent)",
          }}
        />
        <div
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-[0.04]"
          style={{
            background: "radial-gradient(circle, #0C337C 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 40 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase border border-revolux-blue/30 bg-revolux-blue/5 text-revolux-blue mb-5">
            Galerija radova
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-revolux-black leading-tight tracking-tight mb-5">
            Inspiracija za vaš dom
          </h2>
          <p className="text-gray-500 text-base leading-relaxed">
            Pogledajte neke od naših najreprezentativnijih projekata ugradnje
            PVC i ALU stolarije.
          </p>
        </motion.div>

        {/* Filter pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6, ease: EASE }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          <LayoutGroup id="gallery-filter">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`relative px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  active === cat
                    ? "text-white"
                    : "text-gray-500 hover:text-revolux-black"
                }`}
              >
                {active === cat && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-revolux-black"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </LayoutGroup>
        </motion.div>

        {/* Masonry-style grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[200px]"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <GalleryCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
