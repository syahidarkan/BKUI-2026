import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Users, Calculator, Megaphone, Camera, Clipboard, Wrench,
} from 'lucide-react'

const JK = "'Plus Jakarta Sans', sans-serif"

const bidang = [
  {
    id: 'internal',
    num: '01',
    icon: Users,
    name: 'Bidang Internal',
    desc: 'Mengelola kebutuhan internal organisasi mulai dari administrasi panitia hingga pengembangan sumber daya manusia tim.',
    accent: '#9e4484',
    divisi: [
      {
        name: 'Divisi Administrasi',
        body: 'Mengurus seluruh kebutuhan administratif panitia seperti dokumentasi surat, pengarsipan data, dan koordinasi internal.',
      },
      {
        name: 'Divisi PSDM',
        body: 'Pengembangan Sumber Daya Manusia. Bertanggung jawab atas orientasi, pelatihan, dan kesejahteraan panitia.',
      },
    ],
  },
  {
    id: 'keuangan',
    num: '02',
    icon: Calculator,
    name: 'Bidang Keuangan',
    desc: 'Memastikan keberlanjutan finansial program melalui pengelolaan anggaran, pencarian sponsor, dan pengelolaan revenue program.',
    accent: '#a64e74',
    divisi: [
      {
        name: 'Divisi Project',
        body: 'Mengelola proyek-proyek pendapatan strategis dan kerja sama bernilai finansial bagi program.',
      },
      {
        name: 'Divisi Corporate Relation',
        body: 'Menjalin dan menjaga hubungan dengan perusahaan dan lembaga sebagai mitra pendanaan program.',
      },
      {
        name: 'Divisi Ticketing',
        body: 'Mengelola sistem tiket untuk acara-acara yang membutuhkan pendaftaran berbayar.',
      },
      {
        name: 'Divisi Bazaar',
        body: 'Mengorganisir kegiatan bazaar sebagai salah satu sumber pendapatan program.',
      },
    ],
  },
  {
    id: 'eksternal',
    num: '03',
    icon: Megaphone,
    name: 'Bidang Eksternal',
    desc: 'Mengelola komunikasi dan relasi luar dari roadshow ke sekolah hingga strategi pemasaran digital dan kehumasan.',
    accent: '#ac576c',
    divisi: [
      {
        name: 'Divisi Roadshow',
        body: 'Menyampaikan program BKUI secara langsung ke sekolah-sekolah di seluruh Indonesia.',
      },
      {
        name: 'Divisi Marketing',
        body: 'Merancang dan menjalankan strategi pemasaran untuk meningkatkan jangkauan dan partisipasi program.',
      },
      {
        name: 'Divisi Public Relation',
        body: 'Mengelola citra dan komunikasi publik program seperti media sosial, press release, dan relasi media.',
      },
    ],
  },
  {
    id: 'media-kreatif',
    num: '04',
    icon: Camera,
    name: 'Bidang Media Kreatif',
    desc: 'Menciptakan identitas visual dan mendokumentasikan seluruh momen program dari konten digital hingga dekorasi venue.',
    accent: '#ab566a',
    divisi: [
      {
        name: 'Divisi Desain Grafis',
        body: 'Merancang semua materi visual program seperti poster, konten media sosial, banner, dan brand materials.',
      },
      {
        name: 'Divisi Dokumentasi',
        body: 'Mengabadikan seluruh kegiatan melalui foto dan video berkualitas tinggi untuk arsip dan publikasi.',
      },
      {
        name: 'Divisi Dekorasi',
        body: 'Menciptakan suasana venue yang on-brand seperti penataan ruang, backdrop, dan estetika lokasi acara.',
      },
    ],
  },
  {
    id: 'acara',
    num: '05',
    icon: Clipboard,
    name: 'Bidang Acara',
    desc: 'Jantung operasional program. Merancang dan melaksanakan seluruh rangkaian kegiatan utama BKUI 2026.',
    accent: '#9e4484',
    divisi: [
      {
        name: 'Divisi Bedah Universitas',
        body: 'Mengorganisir sesi pengenalan universitas secara umum seperti jalur masuk, kehidupan kampus, dan fasilitas UI.',
      },
      {
        name: 'Divisi Bedah Fakultas',
        body: 'Mengelola sesi presentasi mendalam tentang masing-masing fakultas di Universitas Indonesia.',
      },
      {
        name: 'Divisi Bedah Jurusan',
        body: 'Menyajikan informasi detail tiap program studi seperti kurikulum, prospek karier, dan kegiatan akademik.',
      },
    ],
  },
  {
    id: 'operasional',
    num: '06',
    icon: Wrench,
    name: 'Bidang Operasional',
    desc: 'Tulang punggung logistik program. Memastikan semua kebutuhan teknis dan fisik terpenuhi dari persiapan hingga hari-H.',
    accent: '#a64e74',
    divisi: [
      {
        name: 'Divisi Logistik',
        body: 'Mengelola pengadaan, penyimpanan, dan distribusi seluruh perlengkapan yang dibutuhkan program.',
      },
      {
        name: 'Divisi Teknis',
        body: 'Bertanggung jawab atas infrastruktur teknis seperti sound system, proyektor, dan seluruh kebutuhan AV.',
      },
      {
        name: 'Divisi Konsumsi',
        body: 'Mengurus kebutuhan konsumsi panitia dan peserta selama pelaksanaan program.',
      },
      {
        name: 'Divisi Keamanan dan Keselamatan',
        body: 'Memastikan seluruh rangkaian acara berjalan aman, tertib, dan sesuai prosedur keselamatan.',
      },
    ],
  },
]

function BidangCard({ item, isOpen, onToggle }) {
  return (
    <motion.div
      layout
      className="border border-[#e5e3e0] bg-white overflow-hidden transition-colors duration-200"
      style={isOpen ? { borderColor: item.accent } : {}}
    >
      <button
        onClick={onToggle}
        className="w-full text-left"
      >
        <div className="flex items-stretch">

          <div
            className="w-1 shrink-0 transition-all duration-200"
            style={{ backgroundColor: isOpen ? item.accent : 'transparent' }}
          />

          <div
            className="shrink-0 flex items-center justify-center w-14 sm:w-16 border-r transition-colors duration-200"
            style={{ borderColor: isOpen ? `${item.accent}30` : '#f0eeec' }}
          >
            <span
              className="font-extrabold text-sm transition-colors duration-200"
              style={{ fontFamily: JK, color: isOpen ? item.accent : '#cccccc' }}
            >
              {item.num}
            </span>
          </div>

          <div className="flex-1 flex items-center justify-between gap-4 px-5 py-4 sm:py-5">
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 shrink-0 flex items-center justify-center transition-colors duration-200"
                style={{ backgroundColor: isOpen ? `${item.accent}12` : '#f5f4f2' }}
              >
                <item.icon
                  size={15}
                  style={{ color: isOpen ? item.accent : '#999999', transition: 'color 0.2s' }}
                />
              </div>

              <div>
                <p
                  className="font-bold text-sm sm:text-base leading-snug transition-colors duration-200"
                  style={{ fontFamily: JK, color: isOpen ? item.accent : '#111111' }}
                >
                  {item.name}
                </p>
                <p className="text-[11px] text-ink-4 mt-0.5 hidden sm:block">
                  {item.divisi.length} divisi
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span
                className="hidden sm:block text-[11px] font-semibold px-2 py-1 rounded"
                style={{
                  color: item.accent,
                  backgroundColor: `${item.accent}10`,
                  border: `1px solid ${item.accent}25`,
                }}
              >
                {item.divisi.length} Divisi
              </span>

              <motion.div
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.2 }}
                className="w-5 h-5 flex items-center justify-center"
              >
                <svg width="10" height="10" viewBox="0 0 10 10" style={{ color: isOpen ? item.accent : '#999999' }}>
                  <line x1="5" y1="0" x2="5" y2="10" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="0" y1="5" x2="10" y2="5" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </motion.div>
            </div>
          </div>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div
              className="border-t ml-1 px-5 sm:px-7 py-6"
              style={{ borderColor: `${item.accent}20` }}
            >
              <p className="text-sm text-[#555555] leading-relaxed mb-6 max-w-2xl">
                {item.desc}
              </p>

              <p
                className="text-[10px] font-bold uppercase tracking-[0.14em] mb-4"
                style={{ color: item.accent }}
              >
                Divisi dalam Bidang ini
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {item.divisi.map((div, i) => (
                  <motion.div
                    key={div.name}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                    className="flex gap-3 p-4"
                    style={{
                      backgroundColor: `${item.accent}06`,
                      borderLeft: `2px solid ${item.accent}40`,
                    }}
                  >
                    <div>
                      <p
                        className="font-semibold text-[#111111] text-sm mb-1"
                        style={{ fontFamily: JK }}
                      >
                        {div.name}
                      </p>
                      <p className="text-xs text-[#777777] leading-relaxed">{div.body}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Divisions() {
  const [openId, setOpenId] = useState(null)

  const totalDivisi = bidang.reduce((acc, b) => acc + b.divisi.length, 0)

  return (
    <section id="divisions" className="bg-paper-2">

      <div className="border-b border-[#e5e3e0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
          <span className="section-label">Posisi Terbuka</span>
          <span className="text-[11px] text-ink-4">
            {bidang.length} Bidang · {totalDivisi} Divisi
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="py-14 border-b border-[#e5e3e0] grid sm:grid-cols-2 gap-6 items-end"
        >
          <h2
            className="text-[clamp(2.2rem,5vw,3.8rem)] font-extrabold text-[#111111] leading-tight"
            style={{ fontFamily: JK }}
          >
            Bidang &amp;{' '}
            <span style={{ color: '#9e4484' }}>Divisi</span>
          </h2>
          <p className="text-ink-3 text-sm leading-relaxed sm:text-right max-w-xs ml-auto">
            Klik pada bidang untuk melihat daftar divisi dan detail peran di dalamnya.
          </p>
        </motion.div>

        <div className="py-10 flex flex-col gap-3">
          {bidang.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
            >
              <BidangCard
                item={item}
                isOpen={openId === item.id}
                onToggle={() => setOpenId(openId === item.id ? null : item.id)}
              />
            </motion.div>
          ))}
        </div>

        <div className="pb-10 border-t border-[#e5e3e0] pt-6 flex items-center gap-3">
          <span className="accent-line" />
          <p className="text-xs text-ink-4">
            Semua posisi terbuka untuk mahasiswa aktif UI dari seluruh program studi dan jenjang.
          </p>
        </div>

      </div>
    </section>
  )
}
