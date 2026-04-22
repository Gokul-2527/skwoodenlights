"use client";
import HeroCarousel from "@/components/Carousel/HeroCarousel";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import axios from "axios";
import { api } from "../envfile/api";
import CategoryPage from "@/components/Category Page/CategoryPage";
import NotLoggedInModal from "@/components/Modal/NotLoggedInModal";
import { motion } from "framer-motion";
import HeroVideoBackground from "@/components/Carousel/HeroCarousel";
import LightImg from "../../assets/LightImage.png";
import Link from "next/link";

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

function HomePages() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fAQData, setFAQData] = useState([]);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    fetchProducts();
    fetchFAQs();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${api}/api/products/get`);
      if (res.data.success) {
        setProducts(res.data.data.filter((p) => p.isTrending));
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchFAQs = async () => {
    try {
      const res = await axios.get(`${api}/api/faq/all`);
      if (res.data.success) setFAQData(res?.data?.data);
    } catch (error) {
      console.error("Error fetching FAQs:", error);
    }
  };

  return (
    <div className="overflow-hidden">
      <HeroVideoBackground />

      {/* 🌟 Trending Products Section */}
      <section className="py-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 tracking-wide">
            ✨ Trending Products on <span className="text-red-600">SALE</span>{" "}
            ✨
          </h2>
          <p className="text-gray-500 mt-2 text-lg">
            Explore our best-selling lamps.
          </p>
        </motion.div>

        {loading ? (
          <div className="text-center py-10">Loading products...</div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-6 md:px-16"
          >
            {products.map((product) => (
              <motion.div
                variants={fadeInUp}
                key={product.recordId}
                whileHover={{ y: -10 }}
                onClick={() =>
                  router.push(`/Home/ProductListing/${product.slug}`)
                }
                className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all border border-gray-100 cursor-pointer"
              >
                {product.discountPrice < product.price && product.stock > 0 && (
                  <span className="absolute z-30 mt-3 ml-3 bg-[#A52A2A] text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    SALE
                  </span>
                )}
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={product.images?.[0]}
                    alt={product.identifier}
                    fill
                    className="object-cover transform group-hover:scale-110 transition duration-700"
                  />
                </div>
                <div className="p-5 text-center">
                  <h3 className="font-semibold text-lg text-gray-800 group-hover:text-red-600 transition-colors">
                    {product.identifier}
                  </h3>
                  <div className="flex justify-center gap-3 mt-2">
                    <span className="text-xl font-bold text-red-600">
                      ₹{product.discountPrice}
                    </span>
                    <span className="text-gray-400 line-through text-sm">
                      ₹{product.price}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </section>
      <section className="pt-20 px-6 bg-gradient-to-b from-amber-50 to-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          {/* Left Side: Text */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="flex-1 text-center md:text-left"
          >
            <h2 className="text-3xl md:text-5xl font-extrabold mb-8 text-black">
              Quality You Can <span className="text-red-600">Count On</span>
            </h2>
            <div className="space-y-6 text-gray-700 text-lg md:text-xl leading-relaxed">
              <p>
                At{" "}
                <span className="font-semibold text-amber-800">SK Lights</span>,
                quality is at the heart of everything we create. We carefully
                select the finest materials and combine them with expert
                craftsmanship to produce lamps that stand the test of time.
              </p>
              <p>
                From concept to completion, every detail is thoughtfully handled
                to ensure enduring beauty and performance. We specialize in
                timeless, handcrafted wooden lighting made using sustainable
                materials.
              </p>
            </div>

            {/* 👇 ADDED BUTTON HERE */}
            <div className="mt-10">
              <Link href="/Home/AboutUs">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-amber-700 text-white font-bold rounded-full shadow-lg hover:bg-amber-800 hover:shadow-xl transition-all duration-300 tracking-wide"
                >
                  READ MORE ABOUT US
                </motion.button>
              </Link>
            </div>
            {/* 👆 END ADDED BUTTON */}
          </motion.div>

          {/* Right Side: Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex-1 flex justify-center md:justify-end"
          >
            <Image
              src={LightImg}
              alt="Quality Craftsmanship"
              className="w-full max-w-lg rounded-2xl shadow-2xl object-cover transform hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
        </div>
      </section>
      {/* 🛠️ Feature Sections with Scroll Animations */}
      <div className="relative w-full px-6 md:px-16 py-24 space-y-32">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#fff9f5] via-white to-[#fff0ec]" />

        {[
          {
            id: "01",
            title: "High-Quality Wood",
            desc: "We select premium wood ensuring durability and eco-friendly design.",
            align: "left",
          },
          {
            id: "02",
            title: "Handmade Design",
            desc: "Every lamp is handcrafted by skilled artisans for unique home decor.",
            align: "right",
          },
          {
            id: "03",
            title: "Exquisite Craftsmanship",
            desc: "Meticulous care in every curve and finish for functional art.",
            align: "left",
          },
        ].map((item, i) => (
          <motion.section
            key={item.id}
            initial={{ opacity: 0, x: item.align === "left" ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className={`relative max-w-6xl mx-auto ${
              item.align === "right" ? "text-right" : ""
            }`}
          >
            <div
              className={`absolute ${
                item.align === "left" ? "left-0" : "right-0"
              } top-0 text-[100px] md:text-[120px] font-black text-red-600/10 select-none`}
            >
              {item.id}
            </div>
            <div
              className={`relative ${
                item.align === "left" ? "pl-16 md:pl-24" : "pr-16 md:pr-24"
              }`}
            >
              <div
                className={`w-12 h-[2px] bg-red-800 mb-6 ${
                  item.align === "right" ? "ml-auto" : ""
                }`}
              />
              <h2 className="text-4xl md:text-6xl font-extrabold text-red-900 mb-6">
                {item.title}
              </h2>
              <p className="text-red-800/80 text-lg leading-relaxed max-w-4xl">
                {item.desc}
              </p>
            </div>
          </motion.section>
        ))}
      </div>

      <CategoryPage />

      {/* ❓ FAQ Section */}
      <section className="max-w-4xl mx-auto py-20 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {fAQData.map((faq, index) => (
            <motion.div
              key={index}
              layout
              className={`border rounded-xl p-5 cursor-pointer transition-colors ${
                openIndex === index
                  ? "border-red-500 bg-red-50"
                  : "border-gray-200"
              }`}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <div className="flex justify-between items-center">
                <h3
                  className={`font-medium ${
                    openIndex === index ? "text-red-600" : "text-gray-800"
                  }`}
                >
                  {faq.question}
                </h3>
                {openIndex === index ? (
                  <ChevronUpIcon className="w-5 h-5 text-red-600" />
                ) : (
                  <ChevronDownIcon className="w-5 h-5" />
                )}
              </div>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  className="mt-3 text-gray-600"
                >
                  {faq.answer}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      <NotLoggedInModal
        show={showLoginModal}
        onClose={() => setShowLoginModal(false)}
      />
    </div>
  );
}

export default HomePages;
