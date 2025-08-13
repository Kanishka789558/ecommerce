// 'use client';
// export default function SectionHeader({ kicker, title, actionLabel }:{ kicker: string; title: string; actionLabel?: string; }){
//   return (
//     <div className="flex items-end justify-between">
//       <div>
//         <div className="flex items-center gap-3">
//           <span className="w-4 h-8 bg-primary inline-block rounded-sm"/>
//           <span className="text-primary font-semibold">{kicker}</span>
//         </div>
//         <h2 className="mt-3 text-2xl sm:text-3xl font-semibold">{title}</h2>
//       </div>
//       {actionLabel && (
//         <button className="btn-primary hidden sm:inline-flex">{actionLabel}</button>
//       )}
//     </div>
//   );
// }
export default function SectionHeader({ kicker, title, actionLabel } : { kicker: string; title: string; actionLabel?: string }) {
  return (
    <div className="flex items-end justify-between">
      <div>
        <div className="flex items-center gap-3">
          <span className="w-4 h-8 bg-primary inline-block rounded-sm" />
          <span className="text-primary font-semibold">{kicker}</span>
        </div>
        <h2 className="mt-3 text-2xl sm:text-3xl font-semibold">{title}</h2>
      </div>
      {actionLabel && <button className="btn-primary hidden sm:inline-flex">{actionLabel}</button>}
    </div>
  );
}
