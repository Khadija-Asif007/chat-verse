"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="flex justify-between items-center px-8 py-4 bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50"
    >
      <Link href="/" className="text-2xl font-bold text-indigo-700">
        ChatVerse 💬
      </Link>

      <div className="space-x-6 text-gray-700 font-medium">
        <Link href="/" className="hover:text-indigo-600 transition">Home</Link>
        <Link href="/chat" className="hover:text-indigo-600 transition">Chat</Link>
        <Link href="/about" className="hover:text-indigo-600 transition">About</Link>
        <Link href="/contact" className="hover:text-indigo-600 transition">Contact</Link>
      </div>
    </motion.nav>
  );
}
