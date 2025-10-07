"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-16 bg-white/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl text-center"
      >
        <h1 className="text-4xl font-bold text-indigo-700 mb-6">About ChatVerse 💬</h1>
        <p className="text-gray-700 mb-8 leading-relaxed text-lg">
          ChatVerse is a multi-AI communication platform that brings together advanced
          models like <span className="font-semibold">ChatGPT</span>, <span className="font-semibold">Gemini</span>, 
          and <span className="font-semibold">Claude</span> — all in one beautiful interface.
          Our goal is to make conversations with AI faster, smarter, and more natural.
        </p>

        <div className="relative w-full h-72 rounded-2xl overflow-hidden shadow-lg">
          <Image
            src="/about.jpg"
            alt="About ChatVerse"
            fill
            className="object-cover"
          />
        </div>

        <p className="text-gray-600 mt-8">
          Built with ❤️ using Next.js, TailwindCSS, and Framer Motion.  
          Designed for learners, creators, and developers.
        </p>
      </motion.div>
    </main>
  );
}
