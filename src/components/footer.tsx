"use client";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-indigo-700 text-white text-center py-4 mt-10"
    >
      <p className="text-sm">
        © {new Date().getFullYear()} <span className="font-semibold">ChatVerse</span>.  
        Built with ❤️ using Next.js & TailwindCSS.
      </p>
    </motion.footer>
  );
}
