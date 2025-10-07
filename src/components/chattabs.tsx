"use client";

export default function ChatTabs({ bots, activeBot, setActiveBot }: any) {
  return (
    <div className="flex gap-3 mb-6 justify-center">
      {bots.map((bot: any) => (
        <button
          key={bot.name}
          onClick={() => setActiveBot(bot)}
          className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
            activeBot.name === bot.name
              ? "bg-indigo-600 text-white shadow"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          {bot.name}
        </button>
      ))}
    </div>
  );
}
