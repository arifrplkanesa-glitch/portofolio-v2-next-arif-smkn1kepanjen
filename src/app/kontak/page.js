
export default function KontakPage() {
  return (
    <main className="min-h-screen bg-[#f0faf1] px-6 py-10">
      <div className="mx-auto max-w-5xl">

        {/* Judul Halaman */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            Hubungi Saya
          </h1>

          <p className="mt-2 text-sm text-slate-600">
            Punya pertanyaan atau ingin bekerja sama?
            Isi form berikut.
          </p>
        </div>

        {/* Konten Kontak */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

          {/* Form Kontak */}
          <div className="rounded-xl bg-white dark:bg-gray-800 p-6 shadow-sm md:col-span-2">

            <form className="space-y-4">

              {/* Nama Lengkap */}
              <div>
                <label
                  htmlFor="nama"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Nama lengkap
                </label>

                <input
                  type="text"
                  id="nama"
                  name="nama"
                  placeholder="Masukkan nama lengkap"
                  required
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white dark:bg-gray-800 p-2 text-sm outline-none focus:border-blue-500"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Email
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="nama@email.com"
                  required
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white dark:bg-gray-800 p-2 text-sm outline-none focus:border-blue-500"
                />
              </div>

              {/* Nomor HP */}
              <div>
                <label
                  htmlFor="telepon"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Nomor HP
                </label>

                <input
                  type="tel"
                  id="telepon"
                  name="telepon"
                  placeholder="08xxxxxxxxxx"
                  required
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white dark:bg-gray-800 p-2 text-sm outline-none focus:border-blue-500"
                />
              </div>

              {/* Keperluan */}
              <div>
                <label
                  htmlFor="keperluan"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Keperluan
                </label>

                <select
                  id="keperluan"
                  name="keperluan"
                  required
                  defaultValue=""
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white dark:bg-gray-800 p-2 text-sm text-slate-700 outline-none focus:border-blue-500"
                >
                  <option value="" disabled>
                    -- Pilih Keperluan --
                  </option>

                  <option value="pertanyaan">
                    Pertanyaan
                  </option>

                  <option value="kerja-sama">
                    Kerja Sama
                  </option>

                  <option value="kritik-saran">
                    Kritik dan Saran
                  </option>

                  <option value="lainnya">
                    Lainnya
                  </option>
                </select>
              </div>

              {/* Pesan */}
              <div>
                <label
                  htmlFor="pesan"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Pesan
                </label>

                <textarea
                  id="pesan"
                  name="pesan"
                  rows="5"
                  placeholder="Tulis pesan Anda..."
                  required
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white dark:bg-gray-800 p-2 text-sm outline-none focus:border-blue-500"
                />
              </div>

              {/* Tombol Kirim */}
              <button
                type="submit"
                className="rounded-lg bg-red-700 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-800"
              >
                Kirim Pesan
              </button>

              <p className="text-xs text-gray-500">
                Form ini belum mengirim pesan.
                Pengiriman akan diaktifkan di Minggu 15.
              </p>

            </form>
          </div>

          {/* Informasi Kontak */}
          <div className="h-fit rounded-xl bg-white dark:bg-gray-800 p-6 shadow-sm">

            <h2 className="mb-4 text-lg font-bold text-slate-800">
              Temukan Saya di
            </h2>

            <div className="space-y-4 text-sm">

              <div>
                <p className="font-semibold text-slate-700">
                  GitHub
                </p>

                <p className="text-red-700">
                  https://github.com/arifrplkanesa-glitch
                </p>
              </div>

              <div>
                <p className="font-semibold text-slate-700">
                  Email
                </p>

                <p className="text-red-700">
                 arifrplkanesa@gmail.com
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
