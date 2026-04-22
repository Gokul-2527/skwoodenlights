"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function HeroVideoBackground() {
  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* 🎥 Video Container */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          {/* Ensure the file name matches exactly (Case Sensitive on some servers) */}
          <source src="/videos/SK_Lights_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Dark Overlay for Text Contrast */}
        <div className="absolute inset-0 bg-black/50 z-10" />
      </div>

      {/* 📝 Content Layer */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.3, // Elements will appear one after another
              },
            },
          }}
        >
          {/* The Hook: Focus on the feeling of the lights */}
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-tight"
          >
            ILLUMINATE YOUR <br />
            <span className="text-amber-500 italic">DREAM SPACE</span>
          </motion.h1>

          {/* The Promise: Highlighting craftsmanship */}
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className="text-lg md:text-xl mt-6 text-gray-200 font-medium max-w-3xl mx-auto leading-relaxed"
          >
            Handcrafted wooden lighting designed to bring{" "}
            <br className="hidden md:block" />
            nature's elegance and a warm glow into your home.
          </motion.p>

          {/* Action: Premium Button */}
          <motion.div
            variants={{
              hidden: { opacity: 0, scale: 0.8 },
              visible: { opacity: 1, scale: 1 },
            }}
            className="mt-12"
          >
            <Link href="/Home/Collections">
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0px 0px 20px rgba(245, 158, 11, 0.4)",
                }}
                whileTap={{ scale: 0.95 }}
                className="bg-amber-600 text-white px-8 py-3 rounded-full font-bold text-md uppercase tracking-widest shadow-2xl transition-colors hover:bg-amber-500"
              >
                View Collections
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
      {/* Elegant Bottom Gradient */}
      {/* <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent z-10" /> */}
    </div>
  );
}
