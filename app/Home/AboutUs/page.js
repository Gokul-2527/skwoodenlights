"use client";
import Image from "next/image";
import React from "react";
import pendantLamp from "../../../assets/lamp-light-9.jpg";
import bgAbout from "../../../assets/aboutus-bg.jpg";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import CategoryPage from "@/components/Category Page/CategoryPage";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

export default function About() {
  const router = useRouter();

  return (
    <main className="flex flex-col overflow-hidden">
      {/* 🌟 Hero Section */}
      <div
        className="relative w-full min-h-[85vh] flex items-center"
        style={{
          backgroundImage: `url(${bgAbout.src})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" />

        <div className="relative z-10 w-full px-6 md:px-10 py-20">
          <div className="flex flex-col lg:flex-row gap-12 items-center max-w-7xl mx-auto">
            {/* 📝 Text Section */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="flex-1 text-center lg:text-left"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
                About SK Wooden <br />
                <span className="text-amber-400">Fancy Lights</span>
              </h1>
              <div className="space-y-4 text-lg md:text-xl text-white/90 leading-relaxed max-w-2xl">
                <p>
                  For over 30 years, SK Wooden Fancy Lights has been crafting
                  elegant wooden lamps that combine beauty with durability.
                </p>
                <p>
                  Each lamp is carefully handcrafted with close attention to
                  detail, reflecting our commitment to quality and fine
                  workmanship. We use sustainable materials and traditional
                  techniques to create unique lighting pieces designed to last
                  and enhance interiors for years to come.
                </p>
              </div>
            </motion.div>

            {/* 🖼️ Image Section with Floating Animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="flex justify-center flex-1"
            >
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Image
                  alt="pendantLamp"
                  src={pendantLamp}
                  className="w-[280px] sm:w-[350px] md:w-[400px] rounded-2xl shadow-2xl border-4 border-white/10"
                />
              </motion.div>
            </motion.div>
          </div>

          {/* 🧱 Staggered Highlights (Derived from your content) */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col md:flex-row max-w-7xl mx-auto mt-20 gap-6"
          >
            {[
              {
                title: "Our Process",

                desc: "Each lamp is created by experienced craftsmen using carefully chosen wood to achieve superior design quality and lasting appeal.",
              },

              {
                title: "Our Mission",

                desc: "We are committed to create sustainable, high-quality products that add warmth and refined style to every living space",
              },

              {
                title: "Our Quality",

                desc: "Guided by craftsmanship and experience, we create lamps that uphold lasting quality and refined workmanship.",
              },
            ].map((item, i) => (
              <motion.section
                key={i}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 text-center shadow-xl transition-all duration-300"
              >
                <h2 className="text-2xl font-bold mb-4 text-amber-400">
                  {item.title}
                </h2>
                <p className="text-white/90 text-base md:text-lg">
                  {item.desc}
                </p>
              </motion.section>
            ))}
          </motion.div>
        </div>
      </div>

      {/* 🏆 Quality Section (Replaced Design Approach) */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
        className="py-20 md:py-32 px-6 bg-gradient-to-b from-amber-50 to-white relative"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-8 text-amber-900">
            Our Design Approach
          </h2>
          <div className="space-y-6 text-gray-700 text-lg md:text-xl leading-relaxed">
            <p>
              At our core, we believe that beauty and functionality go hand in
              hand. Our design approach combines elegant aesthetics with
              practical functionality, creating lamps that are not only
              beautiful but also practical and easy to maintain.
            </p>
            <p>
              We strive for excellence in every aspect of our work, from the
              initial design to the finishing touches.
            </p>
          </div>
        </div>
      </motion.section>

      {/* 🏮 Lamp Collections */}
      <section className="py-20 bg-white">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-amber-900">
            Our Lamp Collections
          </h2>
          <p className="text-gray-500 text-lg">
            Explore masterpieces crafted with passion and care.
          </p>
        </motion.div>
        <CategoryPage headingShow={false} />
      </section>

      {/* 🛒 Call to Action */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="text-center py-24 px-6 bg-gradient-to-t from-amber-50 to-white text-white"
      >
        <h2 className="text-3xl md:text-5xl text-gray-600 font-bold mb-6">
          Bring Elegance to Your Home
        </h2>
        <p className="max-w-2xl mx-auto text-lg text-gray-600 mb-10">
          SK Wooden Fancy Lamps brings warmth, style, and craftsmanship to your
          living space. Explore our exquisite lamp collections today.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => router.push("/Home/Collections")}
          className="bg-gradient-to-r cursor-pointer from-amber-600 to-amber-700 text-white px-8 md:px-10 py-3 md:py-4 rounded-full font-semibold shadow-lg hover:shadow-xl hover:from-amber-700 hover:to-amber-800 transition-all duration-700"
        >
          Shop The Collection
        </motion.button>
      </motion.div>
    </main>
  );
}
