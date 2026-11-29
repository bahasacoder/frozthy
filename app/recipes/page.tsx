"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import { generateCartCode } from "@/actions/generalFunctions"
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowLeft,
  MessageCircle,
  ShieldCheck,
  Tag,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { useTheme } from "@/context/ThemeContext";
import { formatRibuan } from "@/actions/generalFunctions";
// Sesuaikan nama action reducer dengan isi file cartSlice.ts Anda
import {
  removeListItemFromCart,
  onUpdateQuantity,
  clearCart,
} from "@/lib/features/cart/cartSlice";

interface CartItem {
  id: string;
  idList: string;
  idProduct?: string;
  idItem: string;
  productName: string;
  productImage: string;
  imagesItem: string;
  hargaItem: number;
  hargaDiskon: number;
  nilaiDiskon: number;
  quantity: number;
  totalHargaItem: number;
  hargaList: number;
}

export default function CartPage() {
  const dispatch = useDispatch();
  const { isDarkMode } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

 const clientDarkMode = mounted ? isDarkMode : false;

  return (
    <div
      className={`min-h-screen overflow-x-hidden font-sans transition-colors duration-500 pb-12 ${
        isDarkMode ? "bg-[#0b0c10] text-gray-100" : "bg-gray-50 text-gray-900"
      }`}
    >

      {/* Kontainer Utama Artikel */}
      <main className="mx-auto my-6 w-full max-w-3xl px-4 sm:my-10 sm:px-6 lg:max-w-4xl">
        <article
          className={`rounded-2xl mt-24 border p-5 shadow-lg transition-colors duration-300 sm:p-8 md:p-12 ${
            isDarkMode
              ? 'shadow-black/40'
              : 'shadow-black/5'
          }`}
        >
          {/* Badge Kategori */}
          <span
            className={`mb-3 inline-block rounded-md px-3 py-1 text-xs font-bold tracking-wider uppercase sm:mb-4 ${
              isDarkMode
                ? 'bg-sky-200 text-sky-800'
                : 'bg-[#f3e5d0] text-[#8c4a0e]'
            }`}
          >
            Teknik Memasak
          </span>

          {/* Judul Artikel */}
          <h1 className="mb-3 font-serif text-2xl leading-snug font-bold sm:mb-4 sm:text-3xl sm:leading-tight md:text-4xl">
            Rahasia Dapur Bintang Lima: Cara Membuat Marinasi Ala Masakan Hotel
          </h1>

          {/* Meta Info */}
          <div
            className={`mb-6 border-b pb-4 text-xs sm:mb-8 sm:pb-6 sm:text-sm ${
              isDarkMode
                ? 'border-[#33302c] text-[#a39c93]'
                : 'border-[#e6dfd5] text-[#6b635b]'
            }`}
          >
            Waktu baca: 4 menit &bull; Panduan Dapur Profesional
          </div>

          {/* Konten Artikel */}
          <div className="space-y-4 text-[15px] leading-relaxed sm:space-y-5 sm:text-base md:text-[17px]">
            <p>
              Pernahkah Anda bertanya-tanya mengapa daging panggang atau ayam bakar di
              restoran hotel terasa begitu <em>juicy</em>, empuk, dan bumbunya meresap
              hingga ke tulang? Rahasianya bukan terletak pada alat masak yang mahal,
              melainkan pada teknik <strong>marinasi</strong> (perendaman bumbu) yang
              tepat.
            </p>
            <p>
              Di dapur profesional, marinasi tidak sekadar melumuri daging dengan
              kecap dan bawang. Ada ilmu dasar di balik penggabungan bahan-bahan agar
              serat daging melunak tanpa hancur, serta rasa gurihnya terkunci
              sempurna. Berikut adalah panduan lengkap cara membuat marinasi ala koki
              hotel yang bisa langsung Anda praktikkan di rumah.
            </p>

            {/* Bagian 1 */}
            <h2
              className={`pt-4 font-serif text-xl font-bold sm:pt-6 sm:text-2xl ${
                isDarkMode ? 'text-sky-400' : 'text-[#c26d1f]'
              }`}
            >
              1. Pahami Formula Emas Marinasi (4 Elemen Utama)
            </h2>
            <p>
              Koki profesional selalu menggunakan empat komponen dasar ini agar bumbu
              marinasi seimbang:
            </p>
            <ul className="ml-5 list-disc space-y-2.5 sm:ml-6">
              <li>
                <strong>Lemak (Oil):</strong> Berfungsi melarutkan aroma rempah,
                menjaga kelembapan daging saat dimasak, dan mencegah daging lengket di
                panggangan.{' '}
                <em>
                  (Contoh: Minyak zaitun, minyak canola, minyak wijen, atau mentega
                  cair).
                </em>
              </li>
              <li>
                <strong>Asam (Acid):</strong> Berperan memecah serat protein yang
                keras agar daging menjadi empuk.{' '}
                <em>
                  (Contoh: Air perasan lemon, jeruk nipis, cuka apel, yoghurt, atau
                  nanas parut).
                </em>
              </li>
              <li>
                <strong>Penyedap &amp; Aromatik:</strong> Memberikan karakter rasa
                utama pada masakan.{' '}
                <em>
                  (Contoh: Bawang putih cincang, jahe, lada hitam, rosemary, ketumbar,
                  bubuk paprika, atau kecap asin).
                </em>
              </li>
              <li>
                <strong>Garam &amp; Pemanis:</strong> Garam menarik kelembapan
                sekaligus mengunci rasa ke dalam daging, sementara pemanis membantu
                proses karamelisasi (warna cokelat mengilap) saat dipanggang.{' '}
                <em>(Contoh: Garam laut, madu, gula palem, atau kecap manis).</em>
              </li>
            </ul>

            {/* Bagian 2 */}
            <h2
              className={`pt-4 font-serif text-xl font-bold sm:pt-6 sm:text-2xl ${
                isDarkMode ? 'text-sky-400' : 'text-[#c26d1f]'
              }`}
            >
              2. Resep Dasar Marinasi Serbaguna Ala Hotel
            </h2>
            <p>
              Racikan ini sangat cocok digunakan untuk ayam, daging sapi (
              <em>steak</em>), maupun makanan laut (<em>seafood</em>).
            </p>

            {/* Kotak Resep Responsif */}
            <div
              className={`my-5 rounded-xl border-l-4 p-4 transition-colors duration-300 sm:my-6 sm:p-6 md:p-8 ${
                isDarkMode
                  ? 'bg-zinc-500/10 border-cyan-600'
                  : 'bg-[#fdf6ec] border-[#c26d1f]'
              }`}
            >
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
                {/* Kolom Bahan */}
                <div>
                  <h3 className="mb-3 text-base font-bold sm:text-lg">
                    Bahan-bahan:
                  </h3>
                  <ul className="ml-5 list-disc space-y-2 sm:ml-6">
                    <li>
                      4 sdm minyak zaitun (bisa diganti minyak goreng biasa atau minyak
                      wijen)
                    </li>
                    <li>2 sdm air perasan lemon atau jeruk nipis</li>
                    <li>
                      2 sdm kecap asin (<em>soy sauce</em>) atau saus tiram
                    </li>
                    <li>1 sdm madu atau gula palem</li>
                    <li>4 siung bawang putih, haluskan atau cincang sangat halus</li>
                    <li>1 sdt lada hitam tumbuk kasar</li>
                    <li>
                      1 sdt bubuk paprika (opsional, untuk warna dan aroma{' '}
                      <em>smoky</em>)
                    </li>
                    <li>
                      1 sdt rempah kering (<em>rosemary</em>, <em>thyme</em>, atau
                      oregano)
                    </li>
                    <li>Garam secukupnya</li>
                  </ul>
                </div>

                {/* Kolom Cara Membuat */}
                <div>
                  <h3 className="mb-3 text-base font-bold sm:text-lg">
                    Cara Membuat:
                  </h3>
                  <ol className="ml-5 list-decimal space-y-2 sm:ml-6">
                    <li>
                      Campurkan semua bahan cair (minyak, air lemon, kecap asin, madu)
                      ke dalam mangkuk, lalu aduk dengan <em>whisk</em> atau garpu
                      hingga menyatu (emulsi).
                    </li>
                    <li>
                      Masukkan bawang putih, lada hitam, rempah kering, dan garam.
                      Aduk rata.
                    </li>
                    <li>
                      Cicipi sedikit bumbu dengan ujung jari sebelum dimasukkan ke
                      daging untuk memastikan rasa asin, asam, dan manisnya sudah pas.
                    </li>
                  </ol>
                </div>
              </div>
            </div>

            {/* Bagian 3 - Fixed Grid & Responsive Cards */}
            <h2
              className={`pt-4 font-serif text-xl font-bold sm:pt-6 sm:text-2xl ${
                isDarkMode ? 'text-sky-400' : 'text-[#c26d1f]'
              }`}
            >
              3. Aturan Waktu Marinasi (Jangan Terlalu Lama!)
            </h2>
            <p>
              Kesalahan paling umum saat memarinasi adalah merendam daging terlalu lama
              hingga teksturnya menjadi lembek atau seperti bubur. Ikuti standar waktu
              dapur profesional berikut:
            </p>

            <div className="my-5 grid grid-cols-1 gap-3 sm:my-6 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
              {[
                {
                  meat: 'Ikan dan Udang',
                  time: '15–30 Menit',
                  desc: 'Daging seafood sangat lembut dan cepat matang oleh zat asam.',
                },
                {
                  meat: 'Dada Ayam (Tanpa Tulang)',
                  time: '30 Menit – 2 Jam',
                  desc: 'Waktu ideal untuk potongan fillet tanpa tulang.',
                },
                {
                  meat: 'Paha Ayam / Ayam Utuh',
                  time: '4 – 12 Jam',
                  desc: 'Disarankan didiamkan semalaman di dalam kulkas.',
                },
                {
                  meat: 'Daging Sapi / Kambing',
                  time: '6 – 24 Jam',
                  desc: 'Agar bumbu menembus serat daging yang tebal.',
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col justify-between rounded-xl border p-4 transition-colors ${
                    isDarkMode
                      ? 'bg-[#2a2622] border-[#33302c]'
                      : 'bg-[#fdf6ec] border-[#e6dfd5]'
                  }`}
                >
                  <div>
                    <h3 className="text-sm font-bold sm:text-base">{item.meat}</h3>
                    <p
                      className={`mt-1 text-base font-extrabold sm:text-lg ${
                        isDarkMode ? 'text-sky-400' : 'text-[#c26d1f]'
                      }`}
                    >
                      {item.time}
                    </p>
                  </div>
                  <p
                    className={`mt-2 text-xs leading-relaxed sm:text-sm  ${
                      isDarkMode ? 'text-[#a39c93]' : 'text-[#6b635b]'
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Bagian 4 */}
            <h2
              className={`pt-4 font-serif text-xl font-bold sm:pt-6 sm:text-2xl ${
                isDarkMode ? 'text-sky-400' : 'text-[#c26d1f]'
              }`}
            >
              4. Trik Rahasia Koki Hotel Agar Hasil Maksimal
            </h2>
            <ul className="ml-5 list-disc space-y-2.5 sm:ml-6">
              <li>
                <strong>Tusuk-tusuk Daging:</strong> Sebelum dilumuri bumbu, tusuk
                daging menggunakan garpu atau sayat tipis permukaannya agar bumbu
                lebih cepat masuk ke bagian dalam.
              </li>
              <li>
                <strong>Gunakan Wadah Non-Reaktif:</strong> Selalu gunakan wadah kaca,
                keramik, atau plastik <em>ziplock</em>. Hindari wadah aluminium atau
                besi karena dapat bereaksi dengan bahan asam dan membuat rasa makanan
                menjadi seperti logam.
              </li>
              <li>
                <strong>Simpan di Kulkas:</strong> Proses marinasi wajib dilakukan di
                dalam kulkas (<em>chiller</em>), bukan di suhu ruang, untuk mencegah
                pertumbuhan bakteri.
              </li>
                <li>
                  <strong>Keringkan Permukaan Sebelum Dimasak:</strong> Sesaat sebelum
                  daging masuk ke wajan atau panggangan, tiriskan sisa bumbu cairnya atau tepuk
                  ringan dengan tisu dapur. Permukaan daging yang terlalu basah akan
                  membuatnya &ldquo;terebus&rdquo;, bukan terpanggang kecokelatan (
                  <em>searing</em>).
                </li>
                <li>
                  <strong>Jangan Pakai Ulang Sisa Bumbu:</strong> Sisa cairan marinasi yang
                  sudah bersentuhan dengan daging mentah mengandung bakteri. Jika ingin
                  menjadikannya saus olesan, masak dan didihkan terlebih dahulu sisa bumbu
                  tersebut selama minimal 3–5 menit.
                </li>
              </ul>

              {/* Penutup */}
              <p
                className={`mt-10 border-t pt-6 italic ${
                  isDarkMode
                    ? 'border-[#33302c] text-[#a39c93]'
                    : 'border-[#e6dfd5] text-[#6b635b]'
                }`}
              >
                Dengan menerapkan teknik dasar ini, masakan rumahan sederhana pun bisa naik
                kelas dengan tekstur lembut dan cita rasa mewah layaknya hidangan hotel
                berbintang. Selamat mencoba!
              </p>
            </div>
          </article>
        </main>
      </div>
  )
}


