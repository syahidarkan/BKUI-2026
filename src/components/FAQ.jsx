import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    q: 'Siapa yang bisa mendaftar sebagai panitia Bedah Kampus UI 2026?',
    a: 'Pendaftaran terbuka untuk seluruh mahasiswa aktif Universitas Indonesia dari semua program studi dan jenjang (S1, D3, vokasi). Tidak ada batasan semester atau IPK minimum.',
  },
  {
    q: 'Apakah ada biaya pendaftaran?',
    a: 'Tidak ada biaya pendaftaran. Seluruh proses seleksi sepenuhnya gratis. Sebagai panitia, kamu justru akan mendapatkan berbagai fasilitas dan apresiasi.',
  },
  {
    q: 'Berapa komitmen waktu yang dibutuhkan?',
    a: 'Fase persiapan membutuhkan sekitar 4–6 jam per minggu untuk rapat dan koordinasi. Pada pekan pelaksanaan bisa full-time. Detail disampaikan saat onboarding.',
  },
  {
    q: 'Bolehkah mendaftar ke lebih dari satu divisi?',
    a: 'Boleh. Kamu bisa mencantumkan divisi utama dan pilihan kedua. Penempatan final berdasarkan hasil seleksi dan kebutuhan tim.',
  },
  {
    q: 'Apa yang didapat sebagai panitia?',
    a: 'Sertifikat resmi BEM UI, jaringan mahasiswa lintas fakultas, pengalaman nyata mengelola event nasional, merchandise eksklusif, dan kepuasan berkontribusi untuk pendidikan Indonesia.',
  },
  {
    q: 'Bagaimana proses seleksinya?',
    a: 'Dua tahap: seleksi berkas (CV dan esai motivasi), lalu wawancara untuk kandidat yang lolos. Seluruh proses berlangsung secara daring.',
  },
  {
    q: 'Apakah pengalaman organisasi sebelumnya wajib?',
    a: 'Tidak wajib. Pengalaman sebelumnya adalah nilai tambah, bukan syarat. Yang lebih penting adalah motivasi, komitmen, dan kemauan belajar.',
  },
]

function FAQItem({ item, isOpen, onToggle, index }) {
  return (
    <motion.div
      initial={{ y: 10, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ delay: index * 0.05, duration: 0.45 }}
      className="border-b border-[#e5e3e0] last:border-0"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-start justify-between gap-6 py-5 text-left hover:bg-[#faf9f8] transition-colors -mx-6 px-6 lg:-mx-10 lg:px-10"
      >
        <span
          className="font-medium text-sm sm:text-base leading-relaxed"
          style={{ color: isOpen ? '#9e4484' : '#111111' }}
        >
          {item.q}
        </span>
        <span className="shrink-0 mt-0.5" style={{ color: isOpen ? '#9e4484' : '#999999' }}>
          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-5 -mx-6 px-6 lg:-mx-10 lg:px-10 pl-6 lg:pl-10">
              <p className="text-sm text-[#555555] leading-relaxed max-w-2xl">{item.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="faq" className="bg-white">

      <div className="border-b border-[#e5e3e0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex items-center justify-between">
          <span className="section-label">Pertanyaan Umum</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid lg:grid-cols-[1fr_2fr] gap-0">

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="py-14 lg:pr-16 lg:border-r border-[#e5e3e0]"
          >
            <h2
              className="text-[clamp(2rem,4vw,3rem)] font-bold text-[#111111] leading-tight mb-4"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Masih ada{' '}
              <br />
              <span style={{ color: '#9e4484' }}>pertanyaan?</span>
            </h2>
            <p className="text-sm text-ink-3 leading-relaxed mb-8 max-w-xs">
              Jawaban atas pertanyaan yang paling sering kami terima.
            </p>
            <a
              href="https://instagram.com/bemui_official"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-ink text-sm"
              style={{ padding: '10px 22px' }}
            >
              Hubungi BEM UI
            </a>
          </motion.div>

          <div className="py-14 lg:pl-16">
            {faqs.map((item, i) => (
              <FAQItem
                key={i}
                item={item}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
