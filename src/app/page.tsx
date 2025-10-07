"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Image
          src="/home.jpg"
          alt="ChatVerse"
          width={400}
          height={400}
          className="rounded-2xl shadow-lg mb-6"
        />
        <h1 className="text-5xl font-extrabold text-indigo-700 mb-4">ChatVerse</h1>
        <p className="text-gray-700 max-w-lg mb-6">
          Talk to your favorite AI models — ChatGPT, Gemini, and Claude — all in one place.
        </p>
        <Link
          href="/chat"
          className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
        >
          Start Chatting 🚀
        </Link>
      </motion.div>
    </main>
  );
}
