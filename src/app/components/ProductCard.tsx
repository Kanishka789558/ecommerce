/* eslint-disable @next/next/no-img-element */
// 'use client';
// import { Heart, Eye, Star } from 'lucide-react';

// type Product = {
//   id: string;
//   title: string;
//   price: number;
//   oldPrice?: number;
//   rating?: number;
//   reviews?: number;
//   image: string;
//   badge?: 'new' | 'sale' | null;
// };

// type Product = {
//   id: string;
//   title: string;
//   price: number;
//   oldPrice?: number;
//   rating: number;
//   reviews: number;
//   image?: string;
//   badge?: string | null;
// };
// type Product = {
//   id: string;
//   title: string;
//   price: number;
//   oldPrice?: number;
//   rating: number;
//   reviews: number;
//   image?: string; // Already optional, so fine for placeholder logic
//   badge?: string | null;
// };


// export default function ProductCard({ product, showAdd = false}:{ product: Product; showAdd?: boolean }){
//   return (
//     <div className="card group overflow-hidden">
//       <div className="relative bg-light h-44 flex items-center justify-center">
//         {product.badge && (
//           <span className={`badge absolute left-3 top-3 ${product.badge==='sale' ? 'badge-sale' : 'bg-emerald-500 text-white'}`}>{product.badge==='sale'?'-40%':'new'}</span>
//         )}
//         <img src={product.image} alt={product.title} className="max-h-36"/>
//         <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition">
//           <button className="p-2 bg-white rounded-full shadow-soft"><Heart className="w-4 h-4"/></button>
//           <button className="p-2 bg-white rounded-full shadow-soft"><Eye className="w-4 h-4"/></button>
//         </div>
//       </div>
//       <div className="p-4 space-y-2">
//         <h3 className="text-sm font-medium line-clamp-2 min-h-[40px]">{product.title}</h3>
//         <div className="flex items-center gap-3">
//           <span className="text-primary font-semibold">${product.price.toFixed(2)}</span>
//           {product.oldPrice && <span className="text-gray-400 line-through text-sm">${product.oldPrice.toFixed(2)}</span>}
//         </div>
//         <div className="flex items-center gap-1 text-amber-500 text-xs">
//           {Array.from({length:5}).map((_,i)=> <Star key={i} className={`w-4 h-4 ${i < Math.round(product.rating||0) ? '' : 'text-gray-300'}`} fill="currentColor"/>) }
//           <span className="text-gray-500">({product.reviews||0})</span>
//         </div>
//         {showAdd && <button className="w-full btn-primary mt-2">Add To Cart</button>}
//       </div>
//     </div>
//   );
// }




// 'use client';
// import { Heart, Eye, Star } from 'lucide-react';

// type Product = {
//   id: string;
//   title: string;
//   price: number;
//   oldPrice?: number;
//   rating: number;
//   reviews: number;
//   image?: string; // optional now
//   badge?: string | null;
// };

// export default function ProductCard({ product, showAdd = false }: { product: Product; showAdd?: boolean }) {
//   return (
//     <div className="card group overflow-hidden">
//       <div className="relative bg-light h-44 flex items-center justify-center">
//         {product.badge && (
//           <span
//             className={`badge absolute left-3 top-3 ${
//               product.badge === 'sale'
//                 ? 'badge-sale'
//                 : 'bg-emerald-500 text-white'
//             }`}
//           >
//             {product.badge === 'sale' ? '-40%' : 'new'}
//           </span>
//         )}

//         {/* FIX: fallback to placeholder image if product.image is missing */}
//         <img
//           src={product.image || '/placeholder.jpg'} // <- your placeholder path here
//           alt={product.title}
//           className="max-h-36 object-contain"
//         />

//         <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition">
//           <button className="p-2 bg-white rounded-full shadow-soft">
//             <Heart className="w-4 h-4" />
//           </button>
//           <button className="p-2 bg-white rounded-full shadow-soft">
//             <Eye className="w-4 h-4" />
//           </button>
//         </div>
//       </div>
//       <div className="p-4 space-y-2">
//         <h3 className="text-sm font-medium line-clamp-2 min-h-[40px]">
//           {product.title}
//         </h3>
//         <div className="flex items-center gap-3">
//           <span className="text-primary font-semibold">
//             ${product.price.toFixed(2)}
//           </span>
//           {product.oldPrice && (
//             <span className="text-gray-400 line-through text-sm">
//               ${product.oldPrice.toFixed(2)}
//             </span>
//           )}
//         </div>
//         <div className="flex items-center gap-1 text-amber-500 text-xs">
//           {Array.from({ length: 5 }).map((_, i) => (
//             <Star
//               key={i}
//               className={`w-4 h-4 ${
//                 i < Math.round(product.rating || 0) ? '' : 'text-gray-300'
//               }`}
//               fill="currentColor"
//             />
//           ))}
//           <span className="text-gray-500">
//             ({product.reviews || 0})
//           </span>
//         </div>
//         {showAdd && (
//           <button className="w-full btn-primary mt-2">Add To Cart</button>
//         )}
//       </div>
//     </div>
//   );
// }




'use client';
import { Heart, Eye, Star } from 'lucide-react';

export type Product = {
  id: string;
  title: string;
  price: number;
  oldPrice?: number;
  rating?: number;
  reviews?: number;
  image?: string;
  badge?: string | null;
};

export default function ProductCard({ product, showAdd = false } : { product: Product; showAdd?: boolean }) {
  const placeholder = '/p.JPG'; // put your p.JPG into /public
  const imgSrc = product.image && product.image.trim() !== '' ? product.image : placeholder;

  return (
    <div className="card group overflow-hidden">
      <div className="relative bg-light h-44 flex items-center justify-center">
        {product.badge && (
          <span className={`badge absolute left-3 top-3 ${product.badge==='sale' ? 'badge-sale' : 'bg-emerald-500 text-white'}`}>
            {product.badge === 'sale' ? '-40%' : product.badge}
          </span>
        )}
        <img src={imgSrc} alt={product.title} className="max-h-36 object-contain" />
        <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition">
          <button className="p-2 bg-white rounded-full shadow-soft"><Heart className="w-4 h-4" /></button>
          <button className="p-2 bg-white rounded-full shadow-soft"><Eye className="w-4 h-4" /></button>
        </div>
      </div>

      <div className="p-4 space-y-2">
        <h3 className="text-sm font-medium line-clamp-2 min-h-[40px]">{product.title}</h3>
        <div className="flex items-center gap-3">
          <span className="text-primary font-semibold">${product.price.toFixed(2)}</span>
          {product.oldPrice && <span className="text-gray-400 line-through text-sm">${product.oldPrice.toFixed(2)}</span>}
        </div>
        <div className="flex items-center gap-1 text-amber-500 text-xs">
          {Array.from({length:5}).map((_,i)=> <Star key={i} className={`w-4 h-4 ${i < Math.round(product.rating||0) ? '' : 'text-gray-300'}`} fill="currentColor"/>) }
          <span className="text-gray-500">({product.reviews||0})</span>
        </div>
        {showAdd && <button className="w-full btn-primary mt-2">Add To Cart</button>}
      </div>
    </div>
  );
}
