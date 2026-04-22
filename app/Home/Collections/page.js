"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "@/app/envfile/api";
import axios from "axios";

// Swiper styles
import "swiper/css";
import "swiper/css/navigation";

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

export default function CollectionPage() {
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(100000);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const router = useRouter();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [prodRes, catRes] = await Promise.all([
        axios.get(`${api}/api/products/get`),
        axios.get(`${api}/api/category/subcategories`),
      ]);
      if (prodRes.data.success) setProducts(prodRes.data.data);
      if (catRes.data.success) setCategories(catRes.data.data);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(
    (p) => p.price >= minPrice && p.price <= maxPrice
  );

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen bg-[#fef9f5]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full"
        />
      </div>
    );

  return (
    <section className="bg-[#fef9f5] min-h-screen py-10 px-6 md:px-20 overflow-hidden">
      {/* Header Section */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="text-center mb-14"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
          Explore Our <span className="text-red-600">Collections</span>
        </h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Discover lighting designs that match your style — handcrafted for your
          unique space.
        </p>
      </motion.div>

      {/* Categories Slider */}
      {categories.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <Swiper
            slidesPerView={3}
            spaceBetween={25}
            navigation={true}
            modules={[Navigation]}
            breakpoints={{
              0: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="category-swiper"
          >
            {categories.map((collection) => (
              <SwiperSlide key={collection.recordId}>
                <motion.div
                  whileHover={{ y: -5 }}
                  onClick={() =>
                    router.push(
                      `/Home/ProductsByCategory?category=${collection.recordId}&name=${collection.identifier}`
                    )
                  }
                  className="bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer group border border-gray-100"
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={collection.image}
                      alt={collection.identifier}
                      fill
                      className="object-cover group-hover:scale-110 transition duration-700"
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-bold text-gray-800 group-hover:text-red-600 transition-colors">
                      {collection.identifier}
                    </h3>
                    <p className="mt-2 text-gray-500 text-sm line-clamp-2">
                      {collection.shortDescription}
                    </p>
                    <button className="mt-4 text-red-600 font-bold text-sm uppercase tracking-wider">
                      Explore →
                    </button>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      )}

      {/* Filters Area */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mb-10 flex flex-wrap items-center justify-between gap-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
      >
        <div className="font-bold text-gray-700">Filter by Price:</div>
        <div className="flex items-center gap-4">
          <input
            type="number"
            value={minPrice}
            onChange={(e) => setMinPrice(Number(e.target.value))}
            className="w-24 border-b-2 border-gray-200 focus:border-red-600 outline-none p-1 transition-colors"
            placeholder="Min"
          />
          <span className="text-gray-400">to</span>
          <input
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-24 border-b-2 border-gray-200 focus:border-red-600 outline-none p-1 transition-colors"
            placeholder="Max"
          />
        </div>
      </motion.div>

      {/* Products Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={minPrice + maxPrice} // Re-animate grid when filters change
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {filteredProducts.map((product) => (
            <motion.div
              variants={fadeInUp}
              key={product.recordId}
              onClick={() =>
                router.push(`/Home/ProductListing/${product.slug}`)
              }
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 cursor-pointer group"
            >
              <div className="relative h-60 overflow-hidden">
                {product.stock !== 0 && (
                  <div className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-full z-10">
                    SALE
                  </div>
                )}
                <Image
                  src={product.images[0]}
                  alt={product.identifier}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-center px-2 translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-white text-sm font-semibold text-center w-full truncate">
                    {product.identifier}
                  </h3>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-800 truncate">
                  {product.identifier}
                </h3>
                <p className="text-gray-500 text-xs mt-1 line-clamp-2 h-8">
                  {product.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-black text-red-600">
                    ₹{product.discountPrice}
                  </span>
                  <button className="py-2 px-3 rounded-full bg-gray-50 group-hover:bg-red-600 group-hover:text-white transition-colors">
                    →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Footer CTA */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="mt-24 text-center bg-white border border-red-100 p-12 rounded-3xl shadow-sm"
      >
        <h2 className="text-3xl font-bold text-gray-800">
          Custom Lighting Needs?
        </h2>
        <p className="mt-3 text-gray-600 max-w-lg mx-auto">
          We specialize in handcrafted wooden designs tailored to your specific
          measurements and decor style.
        </p>
        <button
          onClick={() => router.push("/Home/ContactUs")}
          className="mt-8 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-red-200 transition-all transform hover:scale-105"
        >
          Contact Our Artisans
        </button>
      </motion.div>

      <style jsx global>{`
        .category-swiper .swiper-button-next,
        .category-swiper .swiper-button-prev {
          color: #fff !important;
        }
        .category-swiper .swiper-button-next:after,
        .category-swiper .swiper-button-prev:after {
          font-size: 14px;
          font-weight: bold;
        }
      `}</style>
    </section>
  );
}
