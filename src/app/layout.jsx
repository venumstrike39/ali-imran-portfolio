import "./globals.css";

export const metadata = {
  title: "Ali Imran — AI Video Creator & Video Editor",
  description:
    "Official portfolio of Ali Imran: AI Video Creator and Video Editor specializing in AI-assisted visual storytelling, cinematic concepts, social video editing, and high-impact UGC ad creatives.",
  openGraph: {
    title: "Ali Imran — AI Video Creator & Video Editor",
    description:
      "Turning creative ideas into powerful visual stories — AI video, editing, and commercial content.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#071109",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#071109] text-[#F5F5EF] antialiased selection:bg-[#A8F542] selection:text-[#071109] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}