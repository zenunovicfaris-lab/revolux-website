"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Maximize2, LayoutGrid, Lock, ArrowRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const products = [
  {
    icon: Maximize2,
    title: "ALU Stolarija",
    description:
      "Maksimalna stabilnost i moderan minimalistički izgled za velike staklene površine i poslovne objekte.",
    tag: "ALU",
    accent: "#0C337C",
    imageSrc: "/images/proizvodi/ALU Stolarija.jpg",
  },
  {
    icon: LayoutGrid,
    title: "PVC Stolarija",
    description:
      "Vrhunska toplotna i zvučna izolacija uz elegantan dizajn. Najbolji omjer cijene i premium kvaliteta.",
    tag: "PVC",
    accent: "#0C337C",
    featured: true,
    imageSrc: "/images/proizvodi/PVC Stolarija.jpg",
  },
  {
    icon: Lock,
    title: "Ulazna Vrata",
    description:
      "Spoj maksimalne sigurnosti, naprednih sistema zaključavanja i luksuznog prvog utiska vašeg doma.",
    tag: "VRATA",
    accent: "#0C337C",
    imageSrc: "/images/proizvodi/Ulazna Vrata.jpg",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

function ProductCard({
  icon: Icon,
  title,
  description,
  tag,
  featured,
  imageSrc,
}: (typeof products)[number]) {
  return (
    <motion.div
      variants={cardVariants}
      className="group relative bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col transition-all duration-500 hover:shadow-2xl hover:shadow-revolux-blue/8 cursor-pointer"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      {/* Blue bottom border highlight on hover */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-revolux-blue transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-full" />

      {/* Featured badge */}
      {featured && (
        <div className="absolute top-5 right-5 z-10 px-3 py-1 rounded-full bg-revolux-blue text-white text-[10px] font-bold tracking-widest uppercase shadow-lg shadow-revolux-blue/30">
          Popularno
        </div>
      )}

      {/* Product image with zoom on hover */}
      <div className="relative h-64 overflow-hidden rounded-t-3xl bg-gray-100">
        <motion.div
          className="absolute inset-0"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6, ease: EASE }}
          style={{ originX: 0.5, originY: 0.5 }}
        >
          <Image
            src={imageSrc}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
            style={{ objectFit: "cover" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
        </motion.div>

        {/* Tag pill */}
        <div className="absolute top-5 left-5 z-10 px-3 py-1 rounded-full backdrop-blur-md bg-white/80 border border-white/40 shadow-sm">
          <span className="text-[10px] font-bold tracking-widest text-revolux-blue uppercase">{tag}</span>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-7 gap-4">
        {/* Icon */}
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
          style={{ background: "rgba(12,51,124,0.07)", border: "1px solid rgba(12,51,124,0.12)" }}
        >
          <Icon size={20} className="text-revolux-blue" />
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold text-revolux-black tracking-tight leading-tight">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-500 text-sm leading-relaxed flex-1">
          {description}
        </p>

        {/* CTA link */}
        <motion.div
          className="flex items-center gap-2 text-revolux-blue text-sm font-semibold group/link mt-auto pt-2 border-t border-gray-50"
          whileHover="hover"
        >
          <span>Saznaj više</span>
          <motion.span
            variants={{ hover: { x: 5 } }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <ArrowRight size={14} />
          </motion.span>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function ProductsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const headingInView = useInView(headingRef, { once: true, margin: "-80px" });
  const gridInView = useInView(gridRef, { once: true, margin: "-60px" });

  return (
    <section
      id="proizvodi"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-revolux-gray overflow-hidden"
    >
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 left-0 w-full h-px opacity-20"
          style={{ background: "linear-gradient(90deg, transparent, #0C337C 30%, #0C337C 70%, transparent)" }}
        />
        <div
          className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full opacity-[0.04]"
          style={{ background: "radial-gradient(circle, #0C337C 0%, transparent 70%)" }}
        />
        <div
          className="absolute top-20 right-0 w-px h-64 opacity-10"
          style={{ background: "linear-gradient(to bottom, transparent, #0C337C, transparent)" }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">

        {/* Heading block */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 40 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
          className="text-center max-w-2xl mx-auto mb-16 lg:mb-20"
        >
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase border border-revolux-blue/30 bg-revolux-blue/5 text-revolux-blue mb-5">
            Naša ponuda
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-revolux-black leading-tight tracking-tight mb-5">
            Premium PVC i ALU sistemi
          </h2>
          <p className="text-gray-500 text-base leading-relaxed">
            Odaberite idealno rješenje za vaš objekat. Spoj vrhunske tehnologije i
            elegantnog dizajna.
          </p>
        </motion.div>

        {/* Products grid */}
        <motion.div
          ref={gridRef}
          variants={containerVariants}
          initial="hidden"
          animate={gridInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {products.map((product) => (
            <ProductCard key={product.title} {...product} />
          ))}
        </motion.div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={gridInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8, ease: EASE }}
          className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-4 text-center"
        >
          <p className="text-gray-400 text-sm">
            Niste sigurni koji proizvod odabrati?
          </p>
          <a
            href="#kontakt"
            className="inline-flex items-center gap-2 text-sm font-semibold text-revolux-blue hover:underline underline-offset-4 transition-all"
          >
            Konsultujte se s nama besplatno
            <ArrowRight size={14} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
