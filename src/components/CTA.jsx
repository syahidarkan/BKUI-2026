import { motion } from 'framer-motion'
import { ArrowRight, Instagram, Mail } from 'lucide-react'

export default function CTA() {
  return (
    <>
      <section
        id="apply"
        className="relative overflow-hidden"
        style={{ backgroundColor: '#111111' }}
      >
        <div
          className="absolute top-0 left-0 right-0 h-1"
          style={{ background: 'linear-gradient(90deg, #9e4484, #ab566a)' }}
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 sm:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">

            <motion.div
              initial={{ y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="block w-9 h-0.75" style={{ backgroundColor: '#9e4484' }} />
                <span
                  className="text-xs font-bold tracking-widest uppercase"
                  style={{ color: '#9e4484' }}
                >
                  Daftarkan Dirimu
                </span>
              </div>

              <h2
                className="text-[clamp(2.5rem,5vw,4.5rem)] font-bold text-white leading-tight mb-6"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Siap menjadi
                <br />
                bagian dari
                <br />
                <span style={{ color: '#ab566a' }}>sejarah ini?</span>
              </h2>

              <p className="text-base leading-relaxed mb-10 max-w-md" style={{ color: 'rgba(255,255,255,0.55)' }}>
                Ribuan siswa menunggu. Kamu bisa menjadi salah satu yang mewujudkan
                perubahan itu. Daftarkan diri sebagai panitia Bedah Kampus UI 2026.
              </p>

              <div className="flex flex-wrap gap-3">
                <a href="#" className="btn-white">
                  Isi Formulir Pendaftaran
                  <ArrowRight size={15} />
                </a>
                <a
                  href="https://instagram.com/bemui_official"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-white"
                >
                  <Instagram size={15} />
                  Follow BEM UI
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="flex flex-col gap-0"
              style={{ border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <div className="px-7 py-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <p
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: 'rgba(255,255,255,0.3)' }}
                >
                  Informasi Pendaftaran
                </p>
              </div>

              {[
                { label: 'Status', value: 'Segera Dibuka', accent: true },
                { label: 'Periode Pendaftaran', value: '1 – 6 Agustus 2026' },
                { label: 'Target Peserta', value: 'Mahasiswa Aktif UI' },
                { label: 'Bidang Tersedia', value: '6 Bidang, 20+ Divisi' },
                { label: 'Biaya Pendaftaran', value: 'Gratis' },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex justify-between items-center px-7 py-4"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <span className="text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>
                    {row.label}
                  </span>
                  <span
                    className="text-sm font-semibold"
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      color: row.accent ? '#9e4484' : '#ffffff',
                    }}
                  >
                    {row.value}
                  </span>
                </div>
              ))}

              <div className="px-7 py-5">
                <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.3)' }}>
                  Pantau terus kanal resmi BEM UI untuk pengumuman pembukaan pendaftaran.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      <footer
        className="border-t"
        style={{ backgroundColor: '#0e0e0e', borderColor: 'rgba(255,255,255,0.06)' }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-10">

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 flex items-center justify-center"
                  style={{ backgroundColor: '#9e4484' }}
                >
                  <span
                    className="text-white font-bold text-xs"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    BK
                  </span>
                </div>
                <div>
                  <p
                    className="text-white text-sm font-semibold"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    Bedah Kampus UI 2026
                  </p>
                  <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
                    Open Recruitment Staff
                  </p>
                </div>
              </div>
              <p
                className="text-xs leading-relaxed max-w-xs"
                style={{ color: 'rgba(255,255,255,0.35)' }}
              >
                Program pengabdian masyarakat nasional BEM Universitas Indonesia untuk
                pemerataan informasi pendidikan tinggi di seluruh Indonesia.
              </p>
            </div>

            <div>
              <p
                className="text-xs font-bold uppercase tracking-widest mb-4"
                style={{ color: 'rgba(255,255,255,0.3)' }}
              >
                Navigasi
              </p>
              <ul className="space-y-2.5">
                {[
                  { label: 'Tentang Program', href: '#about' },
                  { label: 'Kenapa Bergabung', href: '#why-join' },
                  { label: 'Timeline', href: '#timeline' },
                  { label: 'Divisi & Posisi', href: '#divisions' },
                  { label: 'FAQ', href: '#faq' },
                ].map((link) => (
                  <li key={link.href}>
                    <button
                      onClick={() =>
                        document.getElementById(link.href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' })
                      }
                      className="text-sm transition-colors hover:text-white"
                      style={{ color: 'rgba(255,255,255,0.4)' }}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p
                className="text-xs font-bold uppercase tracking-widest mb-4"
                style={{ color: 'rgba(255,255,255,0.3)' }}
              >
                Kontak
              </p>
              <div className="space-y-3">
                <a
                  href="https://instagram.com/bemui_official"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm transition-colors hover:text-white"
                  style={{ color: 'rgba(255,255,255,0.4)' }}
                >
                  <Instagram size={14} style={{ color: '#ab566a' }} />
                  @bemui_official
                </a>
                <a
                  href="mailto:bedahkampus@bem.ui.ac.id"
                  className="flex items-center gap-2.5 text-sm transition-colors hover:text-white"
                  style={{ color: 'rgba(255,255,255,0.4)' }}
                >
                  <Mail size={14} style={{ color: '#9e4484' }} />
                  bedahkampus@bem.ui.ac.id
                </a>
              </div>
            </div>

          </div>

          <div
            className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2"
            style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
          >
            <p className="text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>
              © 2026 BEM Universitas Indonesia · Bedah Kampus UI
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
