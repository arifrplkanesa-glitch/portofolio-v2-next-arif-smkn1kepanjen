import Image from "next/image";

export default function Hero({ nama, tagline }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-6">
      <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-red-500 flex-shrink-0">
        <Image 
          src="/WhatsApp Image 2026-11-14 at 18.58.58.jpeg" 
          alt="Foto Profil" 
          fill 
          className="object-cover"
        />
      </div>
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-950">
          Halo, saya {nama}!
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          {tagline}
        </p>
      </div>
    </div>
  );
}