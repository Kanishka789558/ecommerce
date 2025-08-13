"use client";
import { useMemo } from "react";

// If you plan to use this in a fresh Next.js app (App Router),
// place this file at: app/page.tsx
// Tailwind required (see chat steps). You can also use it in CRA/Vite as a normal React component.

// --- Sample data (replace with API data later) ---
const categories = [
  { id: "c1", name: "Men", image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=1200&q=80&auto=format&fit=crop" },
  { id: "c2", name: "Women", image: "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=1200&q=80&auto=format&fit=crop" },
  { id: "c3", name: "Kids", image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=1200&q=80&auto=format&fit=crop" },
  { id: "c4", name: "Accessories", image: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=1200&q=80&auto=format&fit=crop" },
];

const products = [
  {
    id: "p1",
    title: "Cotton Oversize Tee",
    price: 799,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=1200&q=80&auto=format&fit=crop",
    badge: "New",
  },
  {
    id: "p2",
    title: "Minimal Sneakers",
    price: 3299,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&q=80&auto=format&fit=crop",
    badge: "-20%",
  },
  {
    id: "p3",
    title: "Classic Denim Jacket",
    price: 2499,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: "p4",
    title: "Everyday Backpack",
    price: 1899,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: "p5",
    title: "Slim Fit Chinos",
    price: 1599,
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1520975693416-35e1e1060b47?w=1200&q=80&auto=format&fit=crop",
  },
];

// --- Small UI helpers ---
const Star = ({ filled }: { filled: boolean }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    className={`h-4 w-4 ${filled ? "fill-current" : "fill-transparent"} stroke-current`}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M11.48 3.499a.75.75 0 0 1 1.04 0l2.398 2.39a.75.75 0 0 0 .564.217l3.31-.224a.75.75 0 0 1 .78.98l-1.06 3.128a.75.75 0 0 0 .203.79l2.403 2.338a.75.75 0 0 1-.38 1.28l-3.26.694a.75.75 0 0 0-.57.49l-1.09 3.131a.75.75 0 0 1-1.32.232l-1.9-2.64a.75.75 0 0 0-1.22 0l-1.9 2.64a.75.75 0 0 1-1.32-.232l-1.09-3.131a.75.75 0 0 0-.57-.49l-3.26-.695a.75.75 0 0 1-.38-1.28l2.403-2.338a.75.75 0 0 0 .203-.79L4.427 6.863a.75.75 0 0 1 .78-.98l3.31.223a.75.75 0 0 0 .564-.217l2.398-2.39Z"
    />
  </svg>
);

function Rating({ value = 0 }: { value: number }) {
  const filledCount = useMemo(() => Math.round(value), [value]);
  return (
    <div className="flex items-center gap-1 text-yellow-500">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} filled={i < filledCount} />
      ))}
      <span className="ml-1 text-xs text-gray-600">{value.toFixed(1)}</span>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="absolute left-3 top-3 rounded-full bg-black/80 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
      {children}
    </span>
  );
}

// --- Components ---
function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <a href="#" className="text-xl font-extrabold tracking-tight">Shopio</a>
          <nav className="hidden md:block">
            <ul className="flex items-center gap-6 text-sm text-gray-700">
              <li><a className="transition hover:text-black" href="#">New</a></li>
              <li><a className="transition hover:text-black" href="#">Men</a></li>
              <li><a className="transition hover:text-black" href="#">Women</a></li>
              <li><a className="transition hover:text-black" href="#">Kids</a></li>
              <li><a className="text-red-600 hover:text-red-700" href="#">Sale</a></li>
            </ul>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-2 md:flex">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="7" /><path d="m20 20-3-3"/></svg>
            <input className="w-48 border-none bg-transparent text-sm outline-none" placeholder="Search products…" />
          </div>
          <button aria-label="Account" className="rounded-full p-2 transition hover:bg-gray-100">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5ZM3 22a9 9 0 0 1 18 0"/></svg>
          </button>
          <button aria-label="Cart" className="rounded-full p-2 transition hover:bg-gray-100">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 6h15l-1.5 9h-12z"/><path d="M6 6l-2-3"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/></svg>
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div className="space-y-6">
          <span className="inline-flex items-center rounded-full bg-black px-3 py-1 text-xs font-medium text-white">Up to 50% Off</span>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Elevate your everyday style.</h1>
          <p className="max-w-xl text-gray-600">Discover curated essentials crafted for comfort and designed to last. Free shipping over ₹999.</p>
          <div className="flex flex-wrap gap-3">
            <a href="#" className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white transition hover:opacity-90">Shop Now</a>
            <a href="#" className="rounded-full border border-gray-300 px-5 py-3 text-sm font-medium text-gray-900 transition hover:bg-gray-50">Explore Collections</a>
          </div>
          <div className="grid grid-cols-3 divide-x divide-gray-200 rounded-2xl border border-gray-200 bg-white">
            {[
              { k: "Products", v: "4k+" },
              { k: "Customers", v: "120k+" },
              { k: "Reviews", v: "15k+" },
            ].map((s) => (
              <div key={s.k} className="p-4 text-center">
                <div className="text-lg font-semibold">{s.v}</div>
                <div className="text-xs text-gray-500">{s.k}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-2xl ring-1 ring-black/5">
            <img src="https://images.unsplash.com/photo-1544441893-675973e31985?w=1600&q=80&auto=format&fit=crop" alt="Hero" className="h-full w-full object-cover" />
            <Badge>Trending</Badge>
          </div>
          <div className="pointer-events-none absolute -bottom-8 -left-8 -z-10 h-64 w-64 rounded-full bg-pink-200/40 blur-3xl" />
          <div className="pointer-events-none absolute -right-8 -top-8 -z-10 h-64 w-64 rounded-full bg-blue-200/40 blur-3xl" />
        </div>
      </div>
    </section>
  );
}

function USPs() {
  const items = [
    { title: "Free Shipping", desc: "On orders over ₹999", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 7h11v10H3z"/><path d="M14 10h5l2 3v4h-7z"/><circle cx="7.5" cy="19" r="1.5"/><circle cx="17.5" cy="19" r="1.5"/></svg>
    ) },
    { title: "Secure Payments", desc: "UPI / Cards / COD", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/></svg>
    ) },
    { title: "Easy Returns", desc: "30-day policy", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 12a9 9 0 1 0 3-6.708"/><path d="M3 4v4h4"/></svg>
    ) },
    { title: "Support 24/7", desc: "We’re here to help", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 10a6 6 0 1 0-12 0v4"/><rect x="5" y="14" width="14" height="6" rx="3"/></svg>
    ) },
  ];
  return (
    <section className="border-y border-gray-200 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {items.map((i) => (
          <div key={i.title} className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="rounded-xl bg-gray-100 p-2">{i.icon}</div>
            <div>
              <div className="text-sm font-semibold">{i.title}</div>
              <div className="text-xs text-gray-600">{i.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CategoryGrid() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold">Shop by Category</h2>
            <p className="text-sm text-gray-600">Find what suits your style.</p>
          </div>
          <a className="text-sm font-medium text-gray-900 hover:underline" href="#">View All</a>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <a key={c.id} href="#" className="group relative block overflow-hidden rounded-2xl ring-1 ring-gray-200">
              <img src={c.image} alt={c.name} className="h-64 w-full object-cover transition duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-gray-900">{c.name}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ p }: { p: typeof products[number] }) {
  return (
    <div className="group rounded-2xl border border-gray-200 bg-white p-3 shadow-sm transition hover:shadow-md">
      <div className="relative overflow-hidden rounded-xl">
        <img src={p.image} alt={p.title} className="h-64 w-full object-cover transition duration-300 group-hover:scale-105" />
        {p.badge && <Badge>{p.badge}</Badge>}
        <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
          <div className="absolute right-3 top-3 flex gap-2">
            <button className="pointer-events-auto rounded-full bg-white/90 p-2 shadow">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 21S4 14.5 4 9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 14.5 12 21 12 21Z"/></svg>
            </button>
            <button className="pointer-events-auto rounded-full bg-white/90 p-2 shadow">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 6h13l-2 10H7L5 4H2"/></svg>
            </button>
          </div>
        </div>
      </div>
      <div className="mt-3 space-y-2">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-1 text-sm font-semibold">{p.title}</h3>
          <div className="whitespace-nowrap text-sm font-bold">₹{p.price}</div>
        </div>
        <Rating value={p.rating} />
        <button className="mt-2 w-full rounded-full bg-black px-4 py-2 text-sm font-medium text-white transition hover:opacity-90">Add to Cart</button>
      </div>
    </div>
  );
}

function TrendingGrid() {
  return (
    <section className="bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold">Trending Now</h2>
            <p className="text-sm text-gray-600">Popular picks this week.</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="rounded-full border border-gray-300 px-3 py-1 text-sm">Prev</button>
            <button className="rounded-full border border-gray-300 px-3 py-1 text-sm">Next</button>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PromoBanner() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gray-900 px-8 py-16 text-white">
          <img
            src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1600&q=80&auto=format&fit=crop"
            alt="Sale"
            className="absolute inset-0 h-full w-full object-cover opacity-20"
          />
          <div className="relative max-w-xl">
            <span className="mb-2 inline-block rounded-full bg-white/15 px-3 py-1 text-xs">Limited Time</span>
            <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Mid‑Season Sale is here.</h3>
            <p className="mt-2 text-sm text-white/80">Save up to 50% on selected items. While stocks last.</p>
            <div className="mt-6 flex gap-3">
              <a href="#" className="rounded-full bg-white px-5 py-3 text-sm font-medium text-gray-900">Shop Sale</a>
              <a href="#" className="rounded-full border border-white/50 px-5 py-3 text-sm font-medium text-white">Learn More</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    { name: "Aarav", text: "Great quality and fast delivery!", rating: 5 },
    { name: "Isha", text: "Loved the fit and fabric.", rating: 4 },
    { name: "Kabir", text: "Customer support was super helpful.", rating: 5 },
  ];
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold">What customers say</h2>
          <p className="text-sm text-gray-600">Real reviews from real people.</p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((t, i) => (
            <div key={i} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <Rating value={t.rating} />
              <p className="mt-3 text-sm text-gray-700">“{t.text}”</p>
              <div className="mt-4 text-sm font-semibold">{t.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section className="bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-white to-gray-50 p-8 ring-1 ring-gray-200 sm:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <h3 className="text-2xl font-bold">Join our newsletter</h3>
            <p className="mt-2 text-sm text-gray-600">Get early access to drops, deals, and updates.</p>
            <form className="mt-6 flex items-center gap-3">
              <input type="email" required placeholder="Enter your email"
                className="h-11 flex-1 rounded-full border border-gray-300 bg-white px-4 text-sm outline-none focus:ring-2 focus:ring-gray-900" />
              <button className="h-11 rounded-full bg-black px-6 text-sm font-medium text-white">Subscribe</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <div className="text-sm font-semibold">Company</div>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-gray-900">About</a></li>
              <li><a href="#" className="hover:text-gray-900">Careers</a></li>
              <li><a href="#" className="hover:text-gray-900">Stores</a></li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold">Help</div>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-gray-900">Shipping</a></li>
              <li><a href="#" className="hover:text-gray-900">Returns</a></li>
              <li><a href="#" className="hover:text-gray-900">Support</a></li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold">Legal</div>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-gray-900">Privacy</a></li>
              <li><a href="#" className="hover:text-gray-900">Terms</a></li>
              <li><a href="#" className="hover:text-gray-900">Cookies</a></li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold">Follow</div>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-gray-900">Instagram</a></li>
              <li><a href="#" className="hover:text-gray-900">Twitter</a></li>
              <li><a href="#" className="hover:text-gray-900">YouTube</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-6 text-sm text-gray-600 sm:flex-row">
          <p>© {new Date().getFullYear()} Shopio. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" alt="Visa" className="h-6" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/0e/Mastercard-logo.png" alt="Mastercard" className="h-6" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5a/UPI-Logo-vector.svg" alt="UPI" className="h-6" />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <Hero />
      <USPs />
      <CategoryGrid />
      <TrendingGrid />
      <PromoBanner />
      <Testimonials />
      <Newsletter />
      <Footer />
    </main>
  );
}
