"use client";
import { useState } from "react";
import ChatTabs from "@/components/chattabs";
import ChatBox from "@/components/chatbox";
import { bots } from "@/lib/bots";

export default function ChatPage() {
  const [activeBot, setActiveBot] = useState(bots[0]);

  return (
    <main className="p-8 max-w-4xl mx-auto">
      <ChatTabs bots={bots} activeBot={activeBot} setActiveBot={setActiveBot} />
      <ChatBox bot={activeBot} />
    </main>
  );
}
