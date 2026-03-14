import { motion } from 'framer-motion'

const JK = "'Plus Jakarta Sans', sans-serif"

const fadeUp = {
  hidden: { y: 22, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

const stats = [
  { n: '12+', label: 'Tahun Berdampak', sub: 'Program berjalan sejak 2012' },
  { n: '50+', label: 'Mitra Nasional', sub: 'Perguruan tinggi di seluruh Indonesia' },
  { n: '10K+', label: 'Pelajar Terlayani', sub: 'Dari Sabang sampai Merauke' },
]

const howItWorks = [
  {
    step: '1',
    title: 'Registrasi Sekolah',
    body: 'Sekolah-sekolah dari seluruh Indonesia mendaftarkan diri untuk mengikuti program Bedah Kampus UI.',
    accent: '#9e4484',
  },
  {
    step: '2',
    title: 'Sesi Presentasi & Mentoring',
    body: 'Tim panitia melaksanakan sesi presentasi jalur masuk, program studi, dan beasiswa secara langsung.',
    accent: '#a64e74',
  },
  {
    step: '3',
    title: 'Dampak Langsung',
    body: 'Ribuan siswa mendapat informasi akurat dan kepercayaan diri untuk meraih impian masuk perguruan tinggi.',
    accent: '#ab566a',
  },
]

export default function About() {
  return (
    <section id="about" className="bg-white">

      <div className="border-b border-[#e5e3e0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
          <span className="section-label">Tentang Program</span>
          <span className="text-[11px] text-ink-4 tracking-wide">Program Nasional BEM UI</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-0 border-b border-[#e5e3e0]">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            className="py-14 lg:py-20 lg:pr-14 lg:border-r border-[#e5e3e0] flex flex-col justify-between"
          >
            <div>
              <h2
                className="text-[clamp(2.4rem,5.5vw,4.2rem)] font-extrabold leading-none text-[#111111] mb-8"
                style={{ fontFamily: JK }}
              >
                Apa itu<br />
                <span style={{ color: '#9e4484' }}>Bedah</span><br />
                Kampus UI?
              </h2>

              <div className="space-y-4 text-[#555555] leading-relaxed text-[15px] max-w-lg">
                <p>
                  <strong className="text-[#111111] font-semibold">Bedah Kampus UI </strong>
                  Bedah Kampus Universitas Indonesia (BKUI) 2026 adalah program kerja di bawah
                  Biro Humas BEM UI yang bertujuan menyampaikan informasi dan pengalaman
                  dunia perkuliahan di UI kepada pelajar SMA/sederajat.
                </p>
                <p>
                  BKUI hadir untuk menjawab rendahnya akses dan pemahaman siswa mengenai kehidupan kampus,
                  jalur masuk, serta dinamika akademik dan non-akademik di UI. Melalui rangkaian
                  kegiatan seperti roadshow, webinar, dan talkshow, BKUI menjadi sarana
                  pembelajaran dan pengenalan UI yang inklusif, inspiratif, dan menyenangkan.
                </p>
              </div>
            </div>

            <div
              className="mt-10 p-5"
              style={{
                backgroundColor: 'rgba(158,68,132,0.04)',
                borderLeft: '3px solid #9e4484',
              }}
            >
              <p
                className="text-[#111111] font-bold text-[15px] leading-snug mb-1"
                style={{ fontFamily: JK }}
              >
                Tidak mendaftar sebagai peserta.
              </p>
              <p className="text-ink-3 text-sm">
                Melainkan untuk menjadi bagian dari staff yang mewujudkan program ini.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            className="py-14 lg:py-20 lg:pl-14 flex flex-col"
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex gap-6 py-6 border-b border-[#f0eeec] last:border-0"
              >
                <div className="shrink-0 w-20">
                  <span
                    className="font-extrabold leading-none block"
                    style={{ fontFamily: JK, fontSize: '2.4rem', color: '#9e4484', lineHeight: 1 }}
                  >
                    {s.n}
                  </span>
                </div>
                <div className="flex flex-col justify-center">
                  <p
                    className="font-bold text-[#111111] text-base leading-snug mb-1"
                    style={{ fontFamily: JK }}
                  >
                    {s.label}
                  </p>
                  <p className="text-[#888888] text-xs">{s.sub}</p>
                </div>
              </div>
            ))}

            <div
              className="mt-6 flex items-center justify-between p-5"
              style={{ backgroundColor: '#111111' }}
            >
              <div>
                <p className="text-white font-extrabold text-2xl leading-none" style={{ fontFamily: JK }}>
                  2026
                </p>
                <p className="text-[10px] tracking-widest uppercase mt-1.5" style={{ color: 'rgba(255,255,255,0.4)' }}>
                  Edisi ke-13
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] mb-1" style={{ color: 'rgba(255,255,255,0.3)' }}>Diselenggarakan oleh</p>
                <p className="text-white font-semibold text-sm" style={{ fontFamily: JK }}>
                  BEM Universitas Indonesia
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.65 }}
          className="py-14 border-b border-[#e5e3e0]"
        >
          <p className="section-label mb-6">Bagaimana Program Berjalan</p>

          <div className="grid sm:grid-cols-3 border border-[#e5e3e0]">
            {howItWorks.map((item, i) => (
              <div
                key={item.step}
                className="p-6 sm:p-7"
                style={{ borderRight: i < 2 ? '1px solid #e5e3e0' : 'none' }}
              >
                <div
                  className="text-5xl font-extrabold leading-none mb-4 select-none"
                  style={{ fontFamily: JK, color: `${item.accent}18` }}
                >
                  {item.step}
                </div>
                <div className="w-6 h-0.5 mb-4" style={{ backgroundColor: item.accent }} />
                <h3 className="font-bold text-[#111111] text-base mb-2" style={{ fontFamily: JK }}>
                  {item.title}
                </h3>
                <p className="text-[#777777] text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.blockquote
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="py-12 sm:py-16 max-w-3xl"
        >
          <p
            className="text-xl sm:text-2xl font-semibold text-[#222222] leading-relaxed mb-5 italic"
            style={{ fontFamily: JK }}
          >
            "Bergabunglah bukan hanya untuk menambah pengalaman —
            tapi untuk dampak nyata yang kamu tinggalkan bagi generasi pelajar Indonesia."
          </p>
          <div className="flex items-center gap-3">
            <span className="accent-line" />
            <cite
              className="text-[11px] font-bold not-italic tracking-widest uppercase"
              style={{ color: '#9e4484' }}
            >
              BEM Universitas Indonesia
            </cite>
          </div>
        </motion.blockquote>

      </div>
    </section>
  )
}
