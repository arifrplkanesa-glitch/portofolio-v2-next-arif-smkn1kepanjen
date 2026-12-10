
export default function KontakPage() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="mb-6 text-2xl font-bold">
        Form Kontak
      </h1>

      <form className="space-y-4">
        <div>
          <label htmlFor="nama" className="block font-semibold">
            Nama lengkap
          </label>

          <input
            type="text"
            id="nama"
            name="nama"
            placeholder="arif dwi putranda"
            required
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white p-2"
          />
        </div>

        <div>
          <label htmlFor="email" className="block font-semibold">
            Email
          </label>

          <input
            type="email"
            id="email"
            name="email"
            placeholder="contoh@email.com"
            required
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white p-2"
          />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
        >
          Kirim
        </button>
      </form>
    </main>
  );
}
