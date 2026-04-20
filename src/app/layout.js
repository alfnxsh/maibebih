import { Kalam } from "next/font/google";
import "./globals.css";

const kalam = Kalam({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

export const metadata = {
  title: "hepi annivvvv!",
  description: "let's celebratee our 1st anniv!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${kalam.className} antialiased bg-black select-none`}
      >
        {children}
      </body>
    </html>
  );
}
