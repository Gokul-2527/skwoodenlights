"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import logo from "../../assets/SK_Logo.png";
import Image from "next/image";
import { FaUserAlt } from "react-icons/fa";
import { MdShoppingCart } from "react-icons/md";
import { deleteCookie } from "cookies-next";
import { motion, AnimatePresence } from "framer-motion"; // Added AnimatePresence
import { useSelector } from "react-redux";
import axios from "axios";
import { api } from "@/app/envfile/api";
import NotLoggedInModal from "../Modal/NotLoggedInModal";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cartLenght, setCartLenght] = useState(0);
  const pathname = usePathname();
  const router = useRouter();
  const navItems = ["Home", "Collections", "AboutUs", "ContactUs"];
  const cartItems = useSelector((state) => state.cart.items);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginMessage, setLoginMessage] = useState("");
  const [redirectPath, setRedirectPath] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    setIsLoggedIn(!!token);
    fetchCart(token);
  }, [cartItems]);

  const fetchCart = async (token) => {
    const user = localStorage.getItem("user");
    if (!user) return;
    const userId = JSON.parse(user).recordId;

    try {
      const res = await axios.post(
        `${api}/admin/cart/get`,
        { userId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        setCartLenght(res.data.data.items?.length || 0);
      }
    } catch (error) {
      console.error("Fetch cart error:", error);
    }
  };

  const isActive = (item) => {
    if (item === "Home") return pathname === "/Home" || pathname === "/";
    return pathname.toLowerCase() === `/home/${item.toLowerCase()}`;
  };

  return (
    <nav className="shadow-lg sticky top-0 z-50 bg-white">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-1 md:py-3">
        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <Image
            onClick={() => router.push("/Home")}
            src={logo}
            alt="logo"
            className="bg-black w-[60px] md:w-[90px] lg:w-[120px] md:absolute  md:top-2 rounded-full cursor-pointer z-50"
          />
          <div className="hidden lg:flex pl-36 flex-col">
            <Link
              href="/Home"
              className="text-2xl md:text-3xl font-extrabold text-red-600 tracking-wide"
            >
              S.K. WOODEN <span className="text-black">FANCY LIGHTS</span>
            </Link>
            <span className="text-xs md:text-sm text-red-500 italic">
              Let more light shine in your life ✨
            </span>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-8 font-bold text-sm lg:text-base  tracking-wider text-black">
            {navItems.map((item) => (
              <li key={item} className="relative group">
                <Link
                  href={item === "Home" ? "/Home" : "/Home/" + item}
                  className={`transition-colors duration-300 ${
                    isActive(item)
                      ? "text-red-600"
                      : "text-gray-700 hover:text-red-600"
                  }`}
                >
                  {item}
                </Link>

                {/* Animated Sliding Underline */}
                {isActive(item) ? (
                  <motion.div
                    layoutId="underline"
                    className="absolute -bottom-1 left-0 w-full h-[2px] bg-red-600"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                ) : (
                  <div className="absolute -bottom-1 left-0 w-0 h-[2px] bg-red-600 transition-all duration-300 group-hover:w-full" />
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 rounded-md text-gray-800"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <XMarkIcon className="h-8 w-8" />
          ) : (
            <Bars3Icon className="h-8 w-8" />
          )}
        </button>
      </div>

      {/* Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-white border-t overflow-hidden shadow-inner"
          >
            <ul className="flex flex-col p-4 space-y-2">
              {navItems.map((item, idx) => (
                <motion.li
                  key={item}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Link
                    href={item === "Home" ? "/Home" : "/Home/" + item}
                    className={`block p-3 rounded-xl font-bold transition-all ${
                      isActive(item)
                        ? "bg-red-50 text-red-600"
                        : "text-gray-800 hover:bg-gray-50"
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <NotLoggedInModal
        show={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        content={loginMessage}
        redirectPath={redirectPath}
      />
    </nav>
  );
}
