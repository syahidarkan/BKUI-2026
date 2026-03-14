import { motion } from 'framer-motion'

const JK = "'Plus Jakarta Sans', sans-serif"

const reasons = [
  {
    num: '01',
    title: 'Dampak Sosial Nyata',
    body: 'Kontribusi langsung pada akses pendidikan ribuan siswa dari seluruh Indonesia.',
    featured: true,
    bg: '#111111',
    numColor: 'rgba(158,68,132,0.25)',
    barColor: '#9e4484',
    titleColor: '#ffffff',
    bodyColor: 'rgba(255,255,255,0.5)',
  },
  {
    num: '06',
    title: 'Sertifikasi Resmi BEM UI',
    body: 'Pengakuan resmi atas kontribusimu, apresiasi dari universitas, dan kepuasan menjadi bagian dari sejarah panjang program ini.',
    featured: true,
    bg: '#9e4484',
    numColor: 'rgba(255,255,255,0.15)',
    barColor: 'rgba(255,255,255,0.4)',
    titleColor: '#ffffff',
    bodyColor: 'rgba(255,255,255,0.6)',
  },
]

const grid = [
  {
    num: '02',
    title: 'Jaringan yang Bermakna',
    body: 'Terhubung dengan ratusan mahasiswa UI lintas fakultas, alumni berprestasi, dan mitra institusi nasional.',
    accent: '#a64e74',
  },
  {
    num: '03',
    title: 'Tumbuh Lewat Kerja Nyata',
    body: 'Kepemimpinan, manajemen proyek, komunikasi publik.',
    accent: '#ab566a',
  },
  {
    num: '04',
    title: 'Portofolio yang Berbicara',
    body: 'Penyelenggaraan event nasional dengan ratusan peserta dan mitra perguruan tinggi.',
    accent: '#9e4484',
  },
  {
    num: '05',
    title: 'Tim yang Solid',
    body: 'Bekerja bersama orang-orang dengan semangat yang sama. Pertemanan dari sini sering bertahan paling lama.',
    accent: '#a64e74',
  },
]

function FeaturedRow({ item, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay }}
    >
      <div
        className="grid sm:grid-cols-[100px_1fr] gap-0 -mx-6 px-6 lg:-mx-10 lg:px-10 py-10"
        style={{ backgroundColor: item.bg }}
      >
        <div className="shrink-0 flex items-start pb-2 sm:pb-0">
          <span
            className="font-extrabold leading-none select-none"
            style={{ fontFamily: JK, fontSize: '4.5rem', color: item.numColor, lineHeight: 1 }}
          >
            {item.num}
          </span>
        </div>
        <div className="flex flex-col justify-center">
          <div className="w-8 h-0.5 mb-4" style={{ backgroundColor: item.barColor }} />
          <h3
            className="font-extrabold text-2xl sm:text-3xl leading-tight mb-3"
            style={{ fontFamily: JK, color: item.titleColor }}
          >
            {item.title}
          </h3>
          <p className="text-base leading-relaxed max-w-xl" style={{ color: item.bodyColor }}>
            {item.body}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default function WhyJoin() {
  return (
    <section id="why-join" className="bg-paper-2">

      <div className="border-b border-[#e5e3e0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
          <span className="section-label">Alasan Bergabung</span>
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
            Kenapa jadi{' '}
            <span style={{ color: '#9e4484' }}>panitia</span>?
          </h2>
          <p className="text-[#777777] text-sm leading-relaxed sm:text-right max-w-xs ml-auto">
            Menjadi staff Bedah Kampus UI bukan sekadar mengisi waktu.
            Namun menjadi investasi nyata untuk masa depanmu.
          </p>
        </motion.div>

        <div className="border-b border-[#e5e3e0]">
          <FeaturedRow item={reasons[0]} />
        </div>

        <div className="grid sm:grid-cols-2 border-b border-[#e5e3e0]">
          {grid.map((item, i) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              className="py-8"
              style={{
                borderRight: i % 2 === 0 ? '1px solid #e5e3e0' : 'none',
                borderBottom: i < 2 ? '1px solid #e5e3e0' : 'none',
                paddingLeft: i % 2 !== 0 ? '2rem' : '0',
                paddingRight: i % 2 === 0 ? '2rem' : '0',
              }}
            >
              <div className="flex gap-4">
                <span
                  className="font-extrabold shrink-0 pt-0.5 text-base leading-none"
                  style={{ fontFamily: JK, color: item.accent }}
                >
                  {item.num}
                </span>
                <div>
                  <h3
                    className="font-bold text-[#111111] text-base leading-snug mb-2"
                    style={{ fontFamily: JK }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-ink-3 text-sm leading-relaxed">{item.body}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <FeaturedRow item={reasons[1]} delay={0.05} />

      </div>
    </section>
  )
}
