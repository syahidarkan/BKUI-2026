import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FileText, Users, CheckCircle, Megaphone, Rocket } from 'lucide-react'

const JK = "'Plus Jakarta Sans', sans-serif"

const steps = [
  {
    phase: '01',
    icon: Megaphone,
    title: 'Pengumuman Open Recruitment',
    date: 'Maret 2026',
    desc: 'Informasi resmi dibuka melalui media sosial BEM UI dan laman resmi Bedah Kampus UI. Tandai kalendermu.',
    accent: '#9e4484',
  },
  {
    phase: '02',
    icon: FileText,
    title: 'Pendaftaran Online',
    date: '1 - 6 Agustus 2026',
    desc: 'Isi formulir pendaftaran, unggah CV, dan tulis esai motivasi bergabung sebagai panitia. Semua dilakukan secara daring.',
    accent: '#a64e74',
  },
  {
    phase: '03',
    icon: Users,
    title: 'Seleksi Berkas & Wawancara',
    date: '7 - 9 Agustus 2026',
    desc: 'Kandidat yang lolos seleksi berkas dipanggil untuk sesi wawancara. Proses dilakukan secara daring.',
    accent: '#ac576c',
  },
  {
    phase: '04',
    icon: CheckCircle,
    title: 'Pengumuman Kelulusan',
    date: '10 Agustus 2026',
    desc: 'Hasil seleksi diumumkan. Kandidat terpilih menerima informasi onboarding dan penempatan divisi.',
    accent: '#ab566a',
  },
  {
    phase: '05',
    icon: Rocket,
    title: 'Welcoming Staff',
    date: '16 Agustus 2026',
    desc: 'Seluruh panitia memulai perjalanan bersama — briefing awal, pembentukan tim, dan persiapan menuju hari pelaksanaan.',
    accent: '#9e4484',
  },
]

function TimelineStep({ step, isLast }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <div ref={ref} className="relative grid grid-cols-[48px_1fr] sm:grid-cols-[72px_1fr] gap-0">

      <div className="relative flex flex-col items-center">
        {!isLast && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3, ease: 'easeInOut' }}
            className="absolute top-10 bottom-0 w-px origin-top"
            style={{ backgroundColor: '#e5e3e0', left: '50%', transform: 'translateX(-50%)' }}
          />
        )}

        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.35, delay: 0.1, type: 'spring', stiffness: 300 }}
          className="relative z-10 mt-6 flex items-center justify-center w-10 h-10 rounded-full bg-white border-2"
          style={{ borderColor: step.accent }}
        >
          <step.icon size={16} style={{ color: step.accent }} />
        </motion.div>
      </div>

      <motion.div
        initial={{ x: 20, opacity: 0 }}
        animate={inView ? { x: 0, opacity: 1 } : {}}
        transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="pb-10 pt-5 pl-4 sm:pl-6"
        style={{ borderBottom: isLast ? 'none' : '1px solid #f0eeec' }}
      >
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span
            className="text-[11px] font-bold tracking-widest"
            style={{ color: step.accent, fontFamily: JK }}
          >
            FASE {step.phase}
          </span>
          <span className="text-[#d0ccc9]">·</span>
          <span className="text-[11px] font-semibold" style={{ color: '#ab566a' }}>
            {step.date}
          </span>
        </div>

        <h3
          className="font-bold text-[#111111] text-lg sm:text-xl leading-snug mb-3"
          style={{ fontFamily: JK }}
        >
          {step.title}
        </h3>

        <p className="text-sm text-ink-3 leading-relaxed max-w-lg">
          {step.desc}
        </p>
      </motion.div>

    </div>
  )
}

export default function Timeline() {
  return (
    <section id="timeline" className="bg-white">

      <div className="border-b border-[#e5e3e0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
          <span className="section-label">Alur Pendaftaran</span>
          <span className="text-[11px] text-ink-4">Bedah Kampus UI 2026</span>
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
            Timeline{' '}
            <span style={{ color: '#9e4484' }}>Recruitment</span>
          </h2>
          <p className="text-ink-3 text-sm leading-relaxed sm:text-right max-w-xs ml-auto">
            Ikuti setiap tahap dengan seksama. Jangan sampai lewatkan satu pun tahap yang ada.
          </p>
        </motion.div>

        <div className="py-12 max-w-2xl">
          {steps.map((step, i) => (
            <TimelineStep
              key={step.phase}
              step={step}
              index={i}
              isLast={i === steps.length - 1}
            />
          ))}
        </div>

        <div className="py-7 border-t border-[#e5e3e0] flex items-center gap-3">
          <span className="accent-line" />
          <p className="text-xs text-ink-4">
            Jadwal dapat berubah. Ikuti kanal resmi BEM UI untuk informasi terkini.
          </p>
        </div>

      </div>
    </section>
  )
}
