
// 'use client';
// import { useEffect, useState } from 'react';

// const slides = [
//   {
//     title: 'iPhone 14 Series',
//     subtitle: 'Up to 10% off Voucher',
//     img: 'https://images.unsplash.com/photo-1661961110671-77b4bde50c95?q=80&w=1600&auto=format&fit=crop',
//   },
//   {
//     title: 'New Macbook Pro',
//     subtitle: 'Save up to 15% today',
//     img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1600&auto=format&fit=crop',
//   },
//   {
//     title: 'Apple Watch Ultra',
//     subtitle: 'Limited time offer',
//     img: 'https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?q=80&w=1600&auto=format&fit=crop',
//   },
// ];

// export default function Hero(){
//   const [index, setIndex] = useState(0);
//   useEffect(()=>{
//     const t = setInterval(()=> setIndex(i => (i+1)%slides.length), 4000);
//     return ()=> clearInterval(t);
//   },[]);
//   return (
//     <div className="relative card overflow-hidden">
//       <div className="aspect-[10/4] sm:aspect-[10/3] w-full">
//         {slides.map((s,i)=> (
//           <img key={s.title} src={s.img} alt={s.title} className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i===index ? 'opacity-100' : 'opacity-0'}`} />
//         ))}
//       </div>
//       <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"/>
//       <div className="absolute left-10 top-1/2 -translate-y-1/2 text-white space-y-4">
//         <p className="text-sm opacity-80">Pro.Beyond.</p>
//         <h2 className="text-3xl sm:text-4xl font-semibold">{slides[index].title}</h2>
//         <p className="text-lg">{slides[index].subtitle}</p>
//         <button className="btn-primary">Shop Now</button>
//       </div>
//       <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 slider-dots">
//         {slides.map((_,i)=> (
//           <button key={i} onClick={()=>setIndex(i)} className={i===index? 'active' : ''}/>
//         ))}
//       </div>
//     </div>
//   );
// }









// 


'use client';
import { Truck, Headphones as Headset, ShieldCheck } from 'lucide-react';

export default function FeatureBar() {
  const items = [
    { icon: <Truck className="w-7 h-7"/>, title: 'FREE AND FAST DELIVERY', text: 'Free delivery for all orders over $140' },
    { icon: <Headset className="w-7 h-7"/>, title: '24/7 CUSTOMER SERVICE', text: 'Friendly 24/7 customer support' },
    { icon: <ShieldCheck className="w-7 h-7"/>, title: 'MONEY BACK GUARANTEE', text: 'We return money within 30 days' },
  ];
  return (
    <div className="grid sm:grid-cols-3 gap-6 py-16">
      {items.map(it => (
        <div key={it.title} className="card flex flex-col items-center text-center p-8 gap-3">
          <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center">{it.icon}</div>
          <h4 className="font-semibold">{it.title}</h4>
          <p className="text-sm text-gray-500">{it.text}</p>
        </div>
      ))}
    </div>
  );
}
