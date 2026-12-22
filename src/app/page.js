import Link from "next/link";
import Hero from "@/components/Hero";
import ProyekCard from "@/components/ProyekCard";
import SkillCard from "@/components/SkillCard";
import { proyek } from "@/data/proyek";

const proyekTerbaru = proyek.slice(-3);
<section className="mt-10">
 <h2 className="mb-4 text-2xl font-bold text-utama dark:textsky-200 dark:text-sky-200">Proyek
Terbaru</h2>
 <div className="grid gap-6 md:grid-cols-3">
 {proyekTerbaru.map((item) => (
 <ProyekCard key={item.slug} proyek={item} />
 ))}
 </div>
 <Link href="/proyek" className="mt-6 inline-block rounded-lg bgutama px-5 py-2 font-semibold text-white">
 Lihat semua proyek
 </Link>
</section>

const skills = [
  { nama: "HTML", level: "Menengah" },
  { nama: "CSS", level: "Menengah" },
  { nama: "Git dan GitHub", level: "Menengah" },
  { nama: "Desain poster dengan Canva", level: "Menengah" },
  { nama: "JavaScript", level: "Dasar" },
];

export default function Home() {
  return (
    <main className="min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
       
        <Hero 
          nama="Arif Dwi Putranda" 
          tagline="Siswa kelas X SMK, calon Junior Web Developer di Kelas Industri UBIG." 
        />

        
        <section className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-lg font-bold text-slate-900 mb-2">Tentang Saya</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Saya senang belajar melalui hal-hal yang saya sukai, mulai dari teknologi hingga dunia kreatif. Bagi saya, setiap proyek adalah kesempatan untuk mencoba, berkembang, dan menciptakan sesuatu yang baru.
          </p>
        </section>

       
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-slate-100">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Hobi</h2>
            <ol className="list-decimal list-inside text-sm text-slate-600 space-y-2">
              <li>Bermain game</li>
              <li>Futsal</li>
              <li>Menonton film</li>
              <li>Mendengarkan musik</li>
            </ol>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-slate-100">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Cita-cita</h2>
            <ol className="list-decimal list-inside text-sm text-slate-600 space-y-2">
              <li>Menuntaskan pendidikan SMK</li>
              <li>Berhasil menjadi software engineer</li>
              <li>Menuntaskan Kelas Industri UBIG</li>
              <li>Magang di perusahaan teknologi</li>
              <li>Bekerja di microsoft</li>
            </ol>
          </div>
        </div>

        
        <section className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Keahlian</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {skills.map((skill) => (
              <SkillCard 
                key={skill.nama} 
                nama={skill.nama} 
                level={skill.level} 
              />
            ))}
          </div>
        </section>

        
        <section className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Jadwal Belajar</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-blue-700 text-white text-sm">
                  <th className="p-3 rounded-l-lg font-semibold">Hari</th>
                  <th className="p-3 font-semibold">Waktu</th>
                  <th className="p-3 rounded-r-lg font-semibold">Kegiatan</th>
                </tr>
              </thead>
              <tbody className="text-sm text-slate-600 divide-y divide-slate-100">
                <tr>
                  <td className="p-3 font-medium">Senin</td>
                  <td className="p-3">19.00 - 20.00</td>
                  <td className="p-3">Membaca ulang modul</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium">Minggu</td>
                  <td className="p-3">10.00 - 15.00</td>
                  <td className="p-3">Mengerjakan tugas praktik</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium">Minggu</td>
                  <td className="p-3">18.30 - 21.00</td>
                  <td className="p-3">Merekam video dan menulis laporan</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

      </div>
    </main>
  );
}