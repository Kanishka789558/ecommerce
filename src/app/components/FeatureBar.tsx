'use client';
import { Truck, Headphones as Headset, ShieldCheck } from 'lucide-react';
export default function FeatureBar(){
  const items = [
    { icon: <Truck className="w-7 h-7"/>, title: 'FREE AND FAST DELIVERY', text: 'Free delivery for all orders over $140' },
    { icon: <Headset className="w-7 h-7"/>, title: '24/7 CUSTOMER SERVICE', text: 'Friendly 24/7 customer support' },
    { icon: <ShieldCheck className="w-7 h-7"/>, title: 'MONEY BACK GUARANTEE', text: 'We return money within 30 days' },
  ];
  return (
    <div className="grid sm:grid-cols-3 gap-6 py-16">
      {items.map((it)=> (
        <div key={it.title} className="card flex flex-col items-center text-center p-8 gap-3">
          <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center">{it.icon}</div>
          <h4 className="font-semibold">{it.title}</h4>
          <p className="text-sm text-gray-500">{it.text}</p>
        </div>
      ))}
    </div>
  );
}
