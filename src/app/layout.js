import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const title = "Preetish Ubhrani — AI/ML Developer & Independent Researcher";
const description =
  "Preetish Ubhrani researches reliable autonomous agents and builds full-stack AI applications. Explore SelectiveAgent, MealMemory and Counterplay.";

export const metadata = {
  metadataBase: new URL("https://preetish-ubhrani-portfolio.vercel.app/"),
  title,
  description,
  keywords: ["Preetish Ubhrani", "SelectiveAgent", "AI reliability", "Autonomous agents", "AI/ML", "Full-stack development"],
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} grain antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
