"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function ChatBox({ bot }: { bot: any }) {
  const [messages, setMessages] = useState([{ sender: "bot", text: `👋 Hi! I'm ${bot.name}` }]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { sender: "user", text: input }]);
    setInput("");
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6">
      <div className="h-80 overflow-y-auto space-y-3 mb-4">
        {messages.map((msg, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-3 rounded-lg max-w-xs ${
              msg.sender === "user"
                ? "ml-auto bg-indigo-100 text-right"
                : "mr-auto bg-gray-100 text-left"
            }`}
          >
            {msg.text}
          </motion.div>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Chat with ${bot.name}...`}
          className="flex-1 border rounded-lg px-3 py-2"
        />
        <button
          onClick={handleSend}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Send
        </button>
      </div>
    </div>
  );
}
