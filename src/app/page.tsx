
// 'use client';
// import Hero from '@/app/components/Hero';
// import SectionHeader from '@/app/components/SectionHeader';
// import ProductCard from '@/app/components/ProductCard';
// import FeatureBar from '@/app/components/FeatureBar';
// import { categories, flashSales, bestSelling, exploreProducts } from '@/app/lib/data';
// import { Camera, Headphones, Monitor, Smartphone, Gamepad2 } from 'lucide-react';

// export default function HomePage() {
//   return (
//     <main className="container-xxl space-y-20">
//       {/* Hero */}
//       <div className="grid grid-cols-12 gap-6 pt-8">
//         <aside className="col-span-3 hidden lg:block">
//           <ul className="space-y-3 text-sm">
//             {['Womens Fashion','Mens Fashion','Electronics','Home & Lifestyle','Medicine','Sports & Outdoor','Babys Toys','Groceries & Pets','Health & Beauty'].map((i)=> (
//               <li key={i} className="flex items-center justify-between py-2 border-b border-gray-100">{i}<span>›</span></li>
//             ))}
//           </ul>
//         </aside>
//         <div className="col-span-12 lg:col-span-9">
//           <Hero />
//         </div>
//       </div>

//       {/* Flash Sales */}
//       <section>
//         <SectionHeader kicker="Today's" title="Flash Sales" actionLabel="View All Products" />
//         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 mt-8">
//           {flashSales.map(p => (<ProductCard key={p.id} product={p} showAdd />))}
//         </div>
//       </section>

//       {/* Browse by Category */}
//       <section>
//         <SectionHeader kicker="Categories" title="Browse By Category" />
//         <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 mt-8">
//           {categories.map((c)=> (
//             <div key={c.label} className={`card flex flex-col items-center justify-center py-6 gap-3 border-2 ${c.active ? 'border-primary' : 'border-transparent hover:border-gray-200'} transition`}>
//               {c.icon}
//               <span className="text-sm font-medium">{c.label}</span>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Best Selling */}
//       <section>
//         <SectionHeader kicker="This Month" title="Best Selling Products" actionLabel="View All" />
//         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
//           {bestSelling.map(p => (<ProductCard key={p.id} product={p} />))}
//         </div>
//       </section>

//       {/* Promo banner (Enhance Your Music Experience) */}
//       <section className="bg-black rounded-xl py-12 px-10 flex items-center justify-between overflow-hidden">
//         <div className="text-white max-w-xl space-y-6">
//           <h2 className="text-3xl sm:text-4xl font-semibold">Enhance Your Music Experience</h2>
//           <div className="flex gap-3">
//             {['23','05','59','35'].map((t,i)=> (
//               <div key={i} className="bg-white text-black rounded-full w-14 h-14 flex flex-col items-center justify-center">
//                 <span className="text-sm">{['Days','Hours','Mins','Sec'][i]}</span>
//                 <strong className="text-lg">{t}</strong>
//               </div>
//             ))}
//           </div>
//           <button className="btn-primary">Buy Now!</button>
//         </div>
//         <img alt="Speaker" src="https://images.unsplash.com/photo-1585386959984-a4155223168f?q=80&w=1000&auto=format&fit=crop" className="w-[420px] hidden md:block"/>
//       </section>

//       {/* Explore Our Products */}
//       <section>
//         <SectionHeader kicker="Our Products" title="Explore Our Products" actionLabel="View All Products" />
//         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 mt-8">
//           {exploreProducts.map(p => (<ProductCard key={p.id} product={p} showAdd />))}
//         </div>
//       </section>

//       {/* New Arrival collage */}
//       <section>
//         <SectionHeader kicker="Featured" title="New Arrival" />
//         <div className="grid grid-cols-1 lg:grid-cols-4 grid-rows-2 gap-6 mt-8">
//           <div className="relative col-span-2 row-span-2">
//             <img className="w-full h-full object-cover rounded-xl" src="https://images.unsplash.com/photo-1606813907291-76b84bd017c2?q=80&w=1600&auto=format&fit=crop" alt="PlayStation"/>
//             <div className="absolute bottom-6 left-6 text-white space-y-3 max-w-xs">
//               <h3 className="text-2xl font-semibold">PlayStation 5</h3>
//               <p className="text-sm text-gray-200">Black and White version of the PS5 coming out on sale.</p>
//               <button className="btn-primary">Shop Now</button>
//             </div>
//           </div>
//           <div className="relative">
//             <img className="w-full h-full object-cover rounded-xl" src="https://images.unsplash.com/photo-1510227272981-87123e259b17?q=80&w=1200&auto=format&fit=crop" alt="Women"/>
//             <div className="absolute bottom-4 left-4 text-white space-y-2">
//               <h3 className="text-xl font-semibold">Women’s Collections</h3>
//               <p className="text-xs text-gray-200 max-w-[14rem]">Featured woman collections that give you another vibe.</p>
//               <a className="underline" href="#">Shop Now</a>
//             </div>
//           </div>
//           <div className="grid gap-6">
//             <div className="relative">
//               <img className="w-full h-44 object-cover rounded-xl" src="https://images.unsplash.com/photo-1612198513451-0f47a1b93816?q=80&w=1200&auto=format&fit=crop" alt="Speakers"/>
//               <div className="absolute bottom-3 left-3 text-white">
//                 <h3 className="font-semibold">Speakers</h3>
//                 <a className="underline text-sm" href="#">Shop Now</a>
//               </div>
//             </div>
//             <div className="relative">
//               <img className="w-full h-44 object-cover rounded-xl" src="https://images.unsplash.com/photo-1585386959984-a4155223168f?q=80&w=1200&auto=format&fit=crop" alt="Perfume"/>
//               <div className="absolute bottom-3 left-3 text-white">
//                 <h3 className="font-semibold">Perfume</h3>
//                 <a className="underline text-sm" href="#">Shop Now</a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Feature Bar */}
//       <FeatureBar />
//     </main>
//   );
// }

/* eslint-disable @next/next/no-img-element */
// 'use client';
// import './globals.css';
// import Hero from '@/app/components/Hero';
// import SectionHeader from '@/app/components/SectionHeader';
// import ProductCard from '@/app/components/ProductCard';
// import FeatureBar from '@/app/components/FeatureBar';
// import { categories, flashSales, bestSelling, exploreProducts } from '@/app/lib/data';

// export default function HomePage() {
//   return (
//     <main className="container-xxl space-y-20">
//       {/* Hero */}
//       <div className="grid grid-cols-12 gap-6 pt-8">
//         <aside className="col-span-3 hidden lg:block">
//           <ul className="space-y-3 text-sm">
//             {[
//               'Womens Fashion',
//               'Mens Fashion',
//               'Electronics',
//               'Home & Lifestyle',
//               'Medicine',
//               'Sports & Outdoor',
//               'Babys Toys',
//               'Groceries & Pets',
//               'Health & Beauty',
//             ].map((i) => (
//               <li
//                 key={i}
//                 className="flex items-center justify-between py-2 border-b border-gray-100"
//               >
//                 {i}
//                 <span>›</span>
//               </li>
//             ))}
//           </ul>
//         </aside>
//         <div className="col-span-12 lg:col-span-9">
//           <Hero />
//         </div>
//       </div>

//       {/* Flash Sales */}
//       <section>
//         <SectionHeader
//           kicker="Today's"
//           title="Flash Sales"
//           actionLabel="View All Products"
//         />
//         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 mt-8">
//           {flashSales.map((p) => (
           
//             <ProductCard key={p.id} showAdd product={p} />
//           ))}
//         </div>
//       </section>

//       {/* Browse by Category */}
//       <section>
//         <SectionHeader kicker="Categories" title="Browse By Category" />
//         <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 mt-8">
//           {categories.map((c) => {
//             const Icon = c.icon;
//             return (
//               <div
//                 key={c.label}
//                 className={`card flex flex-col items-center justify-center py-6 gap-3 border-2 ${
//                   c.active
//                     ? 'border-primary'
//                     : 'border-transparent hover:border-gray-200'
//                 } transition`}
//               >
//                 <Icon size={32} />
//                 <span className="text-sm font-medium">{c.label}</span>
//               </div>
//             );
//           })}
//         </div>
//       </section>

//       {/* Best Selling */}
//       <section>
//         <SectionHeader
//           kicker="This Month"
//           title="Best Selling Products"
//           actionLabel="View All"
//         />
//         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
//           {bestSelling.map((p) => (
//             <ProductCard key={p.id} product={p} />
//           ))}
//         </div>
//       </section>

//       {/* Promo banner (Enhance Your Music Experience) */}
//       <section className="bg-black rounded-xl py-12 px-10 flex items-center justify-between overflow-hidden">
//         <div className="text-white max-w-xl space-y-6">
//           <h2 className="text-3xl sm:text-4xl font-semibold">
//             Enhance Your Music Experience
//           </h2>
//           <div className="flex gap-3">
//             {['23', '05', '59', '35'].map((t, i) => (
//               <div
//                 key={i}
//                 className="bg-white text-black rounded-full w-14 h-14 flex flex-col items-center justify-center"
//               >
//                 <span className="text-sm">
//                   {['Days', 'Hours', 'Mins', 'Sec'][i]}
//                 </span>
//                 <strong className="text-lg">{t}</strong>
//               </div>
//             ))}
//           </div>
//           <button className="btn-primary">Buy Now!</button>
//         </div>
//         <img
//           alt="Speaker"
//           src="https://images.unsplash.com/photo-1585386959984-a4155223168f?q=80&w=1000&auto=format&fit=crop"
//           className="w-[420px] hidden md:block"
//         />
//       </section>

//       {/* Explore Our Products */}
//       <section>
//         <SectionHeader
//           kicker="Our Products"
//           title="Explore Our Products"
//           actionLabel="View All Products"
//         />
//         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 mt-8">
//           {exploreProducts.map((p) => (
           
//             <ProductCard key={p.id} product={p} />
//           ))}
//         </div>
//       </section>

//       {/* New Arrival collage */}
//       <section>
//         <SectionHeader kicker="Featured" title="New Arrival" />
//         <div className="grid grid-cols-1 lg:grid-cols-4 grid-rows-2 gap-6 mt-8">
//           <div className="relative col-span-2 row-span-2">
//             <img
//               className="w-full h-full object-cover rounded-xl"
//               src="https://images.unsplash.com/photo-1606813907291-76b84bd017c2?q=80&w=1600&auto=format&fit=crop"
//               alt="PlayStation"
//             />
//             <div className="absolute bottom-6 left-6 text-white space-y-3 max-w-xs">
//               <h3 className="text-2xl font-semibold">PlayStation 5</h3>
//               <p className="text-sm text-gray-200">
//                 Black and White version of the PS5 coming out on sale.
//               </p>
//               <button className="btn-primary">Shop Now</button>
//             </div>
//           </div>
//           <div className="relative">
//             <img
//               className="w-full h-full object-cover rounded-xl"
//               src="https://images.unsplash.com/photo-1510227272981-87123e259b17?q=80&w=1200&auto=format&fit=crop"
//               alt="Women"
//             />
//             <div className="absolute bottom-4 left-4 text-white space-y-2">
//               <h3 className="text-xl font-semibold">Women’s Collections</h3>
//               <p className="text-xs text-gray-200 max-w-[14rem]">
//                 Featured woman collections that give you another vibe.
//               </p>
//               <a className="underline" href="#">
//                 Shop Now
//               </a>
//             </div>
//           </div>
//           <div className="grid gap-6">
//             <div className="relative">
//               <img
//                 className="w-full h-44 object-cover rounded-xl"
//                 src="https://images.unsplash.com/photo-1612198513451-0f47a1b93816?q=80&w=1200&auto=format&fit=crop"
//                 alt="Speakers"
//               />
//               <div className="absolute bottom-3 left-3 text-white">
//                 <h3 className="font-semibold">Speakers</h3>
//                 <a className="underline text-sm" href="#">
//                   Shop Now
//                 </a>
//               </div>
//             </div>
//             <div className="relative">
//               <img
//                 className="w-full h-44 object-cover rounded-xl"
//                 src="https://images.unsplash.com/photo-1585386959984-a4155223168f?q=80&w=1200&auto=format&fit=crop"
//                 alt="Perfume"
//               />
//               <div className="absolute bottom-3 left-3 text-white">
//                 <h3 className="font-semibold">Perfume</h3>
//                 <a className="underline text-sm" href="#">
//                   Shop Now
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Feature Bar */}
//       <FeatureBar />
//     </main>
//   );
// }



'use client';
import Hero from '@/app/components/Hero';
import SectionHeader from '@/app/components/SectionHeader';
import ProductCard from '@/app/components/ProductCard';
import FeatureBar from '@/app/components/FeatureBar';
import { categories, flashSales, bestSelling, exploreProducts } from '@/app/lib/data';

export default function HomePage() {
  return (
    <main className="container-xxl space-y-20 py-8">
      <div className="grid grid-cols-12 gap-6">
        <aside className="col-span-3 hidden lg:block">
          <ul className="space-y-3 text-sm">
            {['Womens Fashion','Mens Fashion','Electronics','Home & Lifestyle','Medicine','Sports & Outdoor','Babys Toys','Groceries & Pets','Health & Beauty'].map((i)=> (
              <li key={i} className="flex items-center justify-between py-2 border-b border-gray-100">{i}<span>›</span></li>
            ))}
          </ul>
        </aside>

        <div className="col-span-12 lg:col-span-9">
          <Hero />
        </div>
      </div>

      {/* Flash Sales */}
      <section>
        <SectionHeader kicker="Today's" title="Flash Sales" actionLabel="View All Products" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 mt-8">
          {flashSales.map(p => (<ProductCard key={p.id} product={p} showAdd />))}
        </div>
      </section>

      {/* Categories */}
      <section>
        <SectionHeader kicker="Categories" title="Browse By Category" />
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 mt-8">
          {categories.map((c)=> {
            const Icon = c.icon;
            return (
              <div key={c.label} className={`card flex flex-col items-center justify-center py-6 gap-3 border-2 ${c.active ? 'border-primary' : 'border-transparent hover:border-gray-200'} transition`}>
                <Icon size={28} />
                <span className="text-sm font-medium">{c.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Best Selling */}
      <section>
        <SectionHeader kicker="This Month" title="Best Selling Products" actionLabel="View All" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
          {bestSelling.map(p => (<ProductCard key={p.id} product={p} />))}
        </div>
      </section>

      {/* Promo */}
      <section className="bg-black rounded-xl py-12 px-10 flex items-center justify-between overflow-hidden">
        <div className="text-white max-w-xl space-y-6">
          <h2 className="text-3xl sm:text-4xl font-semibold">Enhance Your Music Experience</h2>
          <div className="flex gap-3">
            {['23','05','59','35'].map((t,i)=>(
              <div key={i} className="bg-white text-black rounded-full w-14 h-14 flex flex-col items-center justify-center">
                <span className="text-sm">{['Days','Hours','Mins','Sec'][i]}</span>
                <strong className="text-lg">{t}</strong>
              </div>
            ))}
          </div>
          <button className="btn-primary">Buy Now!</button>
        </div>
        <img alt="Speaker" src="https://images.unsplash.com/photo-1585386959984-a4155223168f?q=80&w=1000&auto=format&fit=crop" className="w-[420px] hidden md:block" />
      </section>

      {/* Explore */}
      <section>
        <SectionHeader kicker="Our Products" title="Explore Our Products" actionLabel="View All Products" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 mt-8">
          {exploreProducts.map(p => (<ProductCard key={p.id} product={p} showAdd />))}
        </div>
      </section>

      {/* New arrival collage */}
      <section>
        <SectionHeader kicker="Featured" title="New Arrival" />
        <div className="grid grid-cols-1 lg:grid-cols-4 grid-rows-2 gap-6 mt-8">
          <div className="relative col-span-2 row-span-2">
            <img className="w-full h-full object-cover rounded-xl" src="https://images.unsplash.com/photo-1606813907291-76b84bd017c2?q=80&w=1600&auto=format&fit=crop" alt="PlayStation" />
            <div className="absolute bottom-6 left-6 text-white space-y-3 max-w-xs">
              <h3 className="text-2xl font-semibold">PlayStation 5</h3>
              <p className="text-sm text-gray-200">Black and White version of the PS5 coming out on sale.</p>
              <button className="btn-primary">Shop Now</button>
            </div>
          </div>
          <div className="relative">
            <img className="w-full h-full object-cover rounded-xl" src="https://images.unsplash.com/photo-1510227272981-87123e259b17?q=80&w=1200&auto=format&fit=crop" alt="Women" />
            <div className="absolute bottom-4 left-4 text-white space-y-2">
              <h3 className="text-xl font-semibold">Women’s Collections</h3>
              <p className="text-xs text-gray-200 max-w-[14rem]">Featured woman collections that give you another vibe.</p>
              <a className="underline" href="#">Shop Now</a>
            </div>
          </div>
          <div className="grid gap-6">
            <div className="relative">
              <img className="w-full h-44 object-cover rounded-xl" src="https://images.unsplash.com/photo-1612198513451-0f47a1b93816?q=80&w=1200&auto=format&fit=crop" alt="Speakers" />
              <div className="absolute bottom-3 left-3 text-white">
                <h3 className="font-semibold">Speakers</h3>
                <a className="underline text-sm" href="#">Shop Now</a>
              </div>
            </div>
            <div className="relative">
              <img className="w-full h-44 object-cover rounded-xl" src="https://images.unsplash.com/photo-1585386959984-a4155223168f?q=80&w=1200&auto=format&fit=crop" alt="Perfume" />
              <div className="absolute bottom-3 left-3 text-white">
                <h3 className="font-semibold">Perfume</h3>
                <a className="underline text-sm" href="#">Shop Now</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FeatureBar />

      
    </main>
  );
}
