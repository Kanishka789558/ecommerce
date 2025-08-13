// 'use client';
// import { Search, Heart, ShoppingCart, UserRound } from 'lucide-react';
// import Link from 'next/link';

// export default function Navbar(){
//   return (
//     <header className="border-b border-gray-100">
//       <div className="container-xxl py-5 flex items-center gap-6">
//         <Link href="/" className="text-2xl font-bold">Exclusive</Link>
//         <nav className="hidden md:flex items-center gap-8 text-sm">
//           {['Home','Contact','About','Sign up'].map(i => <a key={i} href="#" className="hover:text-primary">{i}</a>)}
//         </nav>
//         <div className="ml-auto flex items-center gap-3">
//           <div className="relative">
//             <input placeholder="What are you looking for?" className="rounded-md bg-light px-4 py-2 pr-10 text-sm outline-none w-64"/>
//             <Search className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"/>
//           </div>
//           <button className="p-2 rounded-full hover:bg-gray-100"><Heart /></button>
//           <button className="p-2 rounded-full hover:bg-gray-100"><ShoppingCart /></button>
//           <button className="p-2 rounded-full hover:bg-gray-100"><UserRound /></button>
//         </div>
//       </div>
//     </header>
//   );
// }
'use client';
import Link from 'next/link';
import { Search, Heart, ShoppingCart, User } from 'lucide-react';

export default function Navbar(){
  return (
    <header className="border-b border-gray-100">
      <div className="container-xxl py-5 flex items-center gap-6">
        <Link href="/" className="text-2xl font-bold">Exclusive</Link>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          {['Home','Contact','About','Sign up'].map(i => <a key={i} href="#" className="hover:text-primary">{i}</a>)}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <div className="relative">
            <input placeholder="What are you looking for?" className="rounded-md bg-light px-4 py-2 pr-10 text-sm outline-none w-64"/>
            <Search className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"/>
          </div>
          <button className="p-2 rounded-full hover:bg-gray-100"><Heart /></button>
          <button className="p-2 rounded-full hover:bg-gray-100"><ShoppingCart /></button>
          <button className="p-2 rounded-full hover:bg-gray-100"><User /></button>
        </div>
      </div>
    </header>
  );
}
