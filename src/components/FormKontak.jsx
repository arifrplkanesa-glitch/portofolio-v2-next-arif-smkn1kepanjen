"use client";

import { useState } from "react";

const kelasInput = "mt-1 w-full rounded-lg border border-gray-300 bg-white p-2";

export default function FormKontak() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [pesan, setPesan] = useState("");
  const [error, setError] = useState({});

  function kirim(e) {
    e.preventDefault();

    const errorBaru = {};

    if (nama.trim() === "") {
      errorBaru.nama = "Nama wajib diisi.";
    }

    if (!email.includes("@")) {
      errorBaru.email = "Email harus memuat tanda @, contoh nama@gmail.com.";
    }

    setError(errorBaru);

    if (Object.keys(errorBaru).length === 0) {
      setNama("");
      setEmail("");
      setPesan("");
    }
  }

  return (
    <form onSubmit={kirim} noValidate>
      <div>
        <label htmlFor="nama">Nama</label>
        <input
          id="nama"
          className={kelasInput}
          type="text"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />
        {error.nama && <p className="text-red-600">{error.nama}</p>}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          className={kelasInput}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {error.email && <p className="text-red-600">{error.email}</p>}
      </div>

      <div>
        <label htmlFor="pesan">Pesan</label>
        <textarea
          id="pesan"
          className={kelasInput}
          value={pesan}
          onChange={(e) => setPesan(e.target.value)}
        />
      </div>

      <button type="submit">Kirim</button>
    </form>
  );
}

