"use client";
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import toast from "react-hot-toast";
import OfferLogo from "../../../assets/OfferLogo.png";
import warrentyLogo from "../../../assets/warrentyLogo.png";
import codLogo from "../../../assets/codLogo.png";
import Image from "next/image";

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

export default function ContactUs() {
  const [glow, setGlow] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState("");
  const [activeId, setActiveId] = useState(null);
  const features = [
    {
      id: "warranty",
      img: warrentyLogo,
      badge: "1 YEAR WARRANTY",
      title: "1 Year Warranty",
      description: "All products come with a complete one-year warranty.",
      details:
        "All SK Lights products come with a one-year warranty covering manufacturing defects. We stand by the quality of our craftsmanship and are committed to providing reliable support throughout the warranty period.",
    },
    {
      id: "exchange",
      img: codLogo,
      badge: "EXCHANGE AVAILABLE",
      title: "Exchange Policy",
      description: "Easy exchange for damaged or incorrect products.",
      details:
        "At SK Lights, we aim to ensure your complete satisfaction. If you receive a damaged, defective, or incorrect product, you may request an exchange. Kindly ensure the item is unused, uninstalled, and unaltered, and returned in its original condition with all packaging intact to help us process your request smoothly.",
    },
    {
      id: "offers",
      img: OfferLogo,
      badge: "OFFERS AVAILABLE",
      title: "Offers Available",
      description: "Check for ongoing promotions and seasonal discounts.",
      details:
        "We frequently run special promotions on our handcrafted lighting. Please ask our team about any currently available offers or seasonal deals before placing your order to ensure you get the best value for your home.",
    },
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "310dd7ba-767d-4b79-a344-d7f7a607790b",
          subject: "New Contact Enquiry - SK Lights",
          from_name: "SK Wooden Fancy Lights",
          ...formData,
        }),
      });

      const result = await res.json();
      if (result.success) {
        toast.success("Message sent successfully!");
        setStatus("Message sent successfully ✅");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("Failed to send message ❌");
      }
    } catch (error) {
      setStatus("Something went wrong ❌");
    }
  };

  return (
    <section className="relative min-h-screen py-16 px-6 md:px-20 bg-[#fef9f5] overflow-hidden">
      {/* 🌟 Decorative Background Lights */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-100 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-100 rounded-full blur-3xl opacity-50 translate-y-1/2 -translate-x-1/2" />

      {/* Hero Header */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="text-center mb-16 relative z-10"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
          Get in <span className="text-red-600">Touch</span>
        </h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Have questions about our lights or want to place a custom order? We’d
          love to hear from you.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-7xl mx-auto relative z-10">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white shadow-2xl shadow-gray-200/50 rounded-3xl p-8 md:p-10 border border-gray-50"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-8">
            Send Us a Message
          </h2>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              {["name", "email", "phone"].map((field) => (
                <motion.input
                  key={field}
                  whileFocus={{ scale: 1.01 }}
                  type={
                    field === "email"
                      ? "email"
                      : field === "phone"
                      ? "number"
                      : "text"
                  }
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                  required
                  className="w-full border-b-2 border-gray-100 px-4 py-4 focus:border-red-500 outline-none transition-all bg-gray-50/50 rounded-t-lg"
                />
              ))}
              <motion.textarea
                whileFocus={{ scale: 1.01 }}
                rows={4}
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="How can we help you?"
                required
                className="w-full border-b-2 border-gray-100 px-4 py-4 focus:border-red-500 outline-none transition-all bg-gray-50/50 rounded-t-lg"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-red-200"
            >
              Send Message
            </motion.button>

            <AnimatePresence>
              {status && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-sm font-medium text-gray-600"
                >
                  {status}
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </motion.div>

        {/* Contact Info & Map */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-8"
        >
          <div className="bg-white shadow-xl rounded-3xl p-8 border border-gray-50">
            <h2 className="text-2xl font-bold text-gray-800 mb-8">
              Quick Contact
            </h2>
            <ul className="space-y-6">
              {[
                {
                  icon: MapPinIcon,
                  text: "KTC Junction, Udayagiri Colony, Kanjikode, Palakkad – 678621",
                },
                {
                  icon: PhoneIcon,
                  text: "+91 94479 11947 / +91 94962 34766",
                  isLink: true,
                  href: "tel:+919447911947",
                },
                { icon: EnvelopeIcon, text: "support@skwoodenfancylights.com" },
                { icon: ClockIcon, text: "Mon – Sun: 9:30 AM – 8:00 PM" },
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4 group">
                  <div className="p-3 bg-red-50 rounded-xl group-hover:bg-red-600 transition-colors duration-300">
                    <item.icon className="h-6 w-6 text-red-600 group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-gray-600 font-medium pt-2">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white h-full min-h-[300px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.5!2d76.7!3d10.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDQyJzAwLjAiTiA3NsKwNDInMDAuMCJF!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </motion.div>
      </div>

      {/* Feature Highlights */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-24  max-w-7xl mx-auto"
      >
        {features.map((feature) => {
          const isOpen = activeId === feature.id;

          return (
            <motion.div
              key={feature.id}
              variants={fadeInUp}
              className="relative bg-white pt-16 pb-6 px-6 group rounded-3xl border border-dashed border-amber-200 text-center shadow-sm hover:shadow-xl transition-all"
            >
              {/* Icon */}
              <div className="absolute -top-12 left-1/2 group-hover:shadow-amber-700 group-hover:scale-105 transition-all ease-in-out duration-300 -translate-x-1/2 w-24 h-24 rounded-2xl shadow-lg bg-amber-50 flex items-center justify-center ring-8 ring-[#fef9f5]">
                <Image
                  src={feature.img}
                  alt={feature.title}
                  width={80}
                  height={80}
                />
              </div>

              {/* Content */}
              <span className="text-[10px] font-black text-amber-600 tracking-widest uppercase mb-2 block">
                {feature.badge}
              </span>

              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {feature.title}
              </h3>

              <p className="text-gray-500 text-sm leading-relaxed mb-4">
                {feature.description}
              </p>

              {/* Expand Button */}
              <button
                onClick={() => setActiveId(isOpen ? null : feature.id)}
                className="text-amber-700 text-sm font-semibold hover:underline"
              >
                {isOpen ? "Show Less" : "Read More"}
              </button>

              {/* Expandable Content */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden mt-4 text-left bg-amber-50 border border-amber-100 rounded-xl p-4 text-sm text-gray-700"
                  >
                    {feature.details}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </motion.div>
      {/* Store Visit CTA */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="mt-24 text-center bg-amber-900 rounded-[3rem] p-12 text-white shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]" />
        <h2 className="text-3xl font-bold mb-4">Visit Our Experience Center</h2>
        <p className="mt-4 text-amber-100/80 max-w-2xl mx-auto text-lg">
          See the grain of the wood and the warmth of the glow in person. Custom
          consultations available on-site.
        </p>

        {/* Wrap the button in a link to the Google Maps location */}
        <a
          href="https://maps.google.com/?cid=11479399803877848713&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQ"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-8 bg-white text-amber-900 font-bold px-10 py-4 rounded-full hover:bg-amber-100 transition-colors shadow-xl"
        >
          Get Live Directions
        </a>
      </motion.div>
    </section>
  );
}
