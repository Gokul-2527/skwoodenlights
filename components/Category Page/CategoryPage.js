"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import axios from "axios";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { api } from "@/app/envfile/api";

export default function CategoryPage({ headingShow = true }) {
  const [categories, setCategories] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get(`${api}/api/category/subcategories`);
        if (res.data.success) {
          setCategories(res.data.data);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className="w-full bg-[#fef9f5] py-16 px-6 md:px-20 flex flex-col items-center"
    >
      {/* Header */}
      {headingShow && (
        <div className="text-3xl md:text-4xl font-extrabold text-center mb-12">
          Explore Our <span className="text-red-600">Collections</span>
        </div>
      )}

      {/* Swiper Container */}
      <div className="w-full max-w-7xl">
        <Swiper
          slidesPerView={3}
          spaceBetween={30}
          navigation={true}
          modules={[Navigation]}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 1.5 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="category-swiper"
        >
          {categories.map((cat, index) => (
            <SwiperSlide key={index} className="pb-8">
              <motion.div
                whileHover={{ y: -10 }}
                onClick={() =>
                  router.push(
                    `/Home/ProductsByCategory?category=${cat.recordId}&name=${cat.identifier}`
                  )
                }
                className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg bg-white"
              >
                {/* Image Wrapper */}
                <div className="relative w-full h-80 overflow-hidden">
                  <Image
                    src={cat.image}
                    alt={cat.identifier}
                    fill
                    className="object-cover transform group-hover:scale-110 transition duration-700"
                  />

                  {/* Glassmorphism Overlay (Bottom) */}
                  <div className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-md p-4 border-t border-white/20">
                    <p className="text-center font-bold text-lg text-white drop-shadow-md">
                      {cat.identifier}
                    </p>
                  </div>
                </div>

                {/* Hover Dark Overlay with Button Effect */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <span className="bg-white text-black px-6 py-2 rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    View Products
                  </span>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style jsx global>{`
        .category-swiper .swiper-button-next,
        .category-swiper .swiper-button-prev {
          color: #fff !important;
        }
        .category-swiper .swiper-button-next:after,
        .category-swiper .swiper-button-prev:after {
          font-size: 18px;
          font-weight: bold;
        }
      `}</style>
    </motion.div>
  );
}
