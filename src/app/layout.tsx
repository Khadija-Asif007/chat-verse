import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata = {
  title: "ChatVerse | Multi-AI Chat Platform",
  description: "Chat with different AI models like ChatGPT, Gemini & Claude",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-indigo-50 to-purple-100 min-h-screen flex flex-col">
        {/* Navbar */}
        <Navbar />

        {/* Main Page Content */}
        <main className="flex-grow">{children}</main>

        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
