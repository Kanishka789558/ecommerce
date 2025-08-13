// app/layout.tsx
// import type { Metadata } from 'next'
// import './globals.css'

// export const metadata: Metadata = {
//   title: 'My E-commerce Site',
//   description: 'A full e-commerce site built with Next.js & Tailwind',
// }

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode
// }) {
//   return (
//     <html lang="en">
//       <body>{children}</body>
//     </html>
//   )
// }


import './globals.css';
import { Inter } from 'next/font/google';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Exclusive — E‑commerce',
  description: 'Modern e‑commerce homepage built with Next.js + Tailwind',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white text-gray-900`}>        
        <div className="bg-black text-white text-xs">
          <div className="container-xxl flex items-center justify-between py-2">
            <p>Summer Sale For All Swim Suits And Free Express Delivery — OFF 50%!</p>
            <div className="flex items-center gap-6">
              <a href="#" className="underline">ShopNow</a>
              <select className="bg-black outline-none">
                <option>English</option>
                <option>हिन्दी</option>
              </select>
            </div>
          </div>
        </div>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
