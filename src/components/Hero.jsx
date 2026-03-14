import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'

const JK = "'Plus Jakarta Sans', sans-serif"

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
}

const fadeUp = {
  hidden: { y: 28, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

const stats = [
  { n: '50+', label: 'Perguruan Tinggi' },
  { n: '10K+', label: 'Pelajar Terdampak' },
  { n: '20+', label: 'Posisi Panitia' },
  { n: '12 Th', label: 'Berdampak' },
]

const chips = [
  { text: 'Bidang Internal',      delay: 0.7,  floatY: [-4, 4],  dur: 3.2 },
  { text: 'Bidang Keuangan',      delay: 0.85, floatY: [-6, 3],  dur: 2.8 },
  { text: 'Bidang Eksternal',     delay: 1.0,  floatY: [-3, 6],  dur: 3.5 },
  { text: 'Bidang Media Kreatif', delay: 1.15, floatY: [-5, 4],  dur: 3.0 },
  { text: 'Bidang Acara',         delay: 1.3,  floatY: [-4, 5],  dur: 2.6 },
  { text: 'Bidang Operasional',   delay: 1.45, floatY: [-6, 3],  dur: 3.3 },
  { text: 'Roadshow',             delay: 1.6,  floatY: [-3, 5],  dur: 2.9 },
  { text: 'Desain Grafis',        delay: 1.75, floatY: [-5, 3],  dur: 3.6 },
]

export default function Hero() {
  const scrollToAbout = () =>
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="relative min-h-screen flex flex-col bg-[#111111] overflow-hidden pt-16">

      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full py-16">
          <div className="grid lg:grid-cols-[1fr_460px] gap-12 xl:gap-20 items-center">

            <motion.div variants={stagger} initial="hidden" animate="visible">

              <motion.div variants={fadeUp} className="flex items-center gap-3 mb-7">
                <span className="block w-8 h-[2px] bg-[#9e4484]" />
                <span
                  className="text-[11px] font-bold tracking-[0.15em] uppercase"
                  style={{ color: '#9e4484' }}
                >
                  Open Recruitment — Staff BKUI 2026
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="leading-none mb-8 text-white"
                style={{ fontFamily: JK }}
              >
                <span className="block font-extrabold text-[clamp(3.5rem,10vw,8rem)] tracking-[-0.02em]">
                  Bedah
                </span>
                <span className="block font-extrabold text-[clamp(3.5rem,10vw,8rem)] tracking-[-0.02em]">
                  Kampus
                </span>
                <span
                  className="block font-extrabold text-[clamp(3.5rem,10vw,8rem)] tracking-[-0.02em]"
                  style={{ color: '#9e4484' }}
                >
                  UI 2026
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="text-[15px] leading-relaxed mb-9 max-w-md"
                style={{ color: 'rgba(255,255,255,0.5)' }}
              >
                BEM UI 2026 membuka rekrutmen untuk mahasiswa UI yang ingin menjadi bagian dari
                staff Bedah Kampus UI 2026. Bukan hanya sebagai peserta tapi sebagai yang menjalankannya.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3 mb-14">
                <a
                  href="#apply"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="btn-accent"
                >
                  Daftar Jadi Panitia
                  <ArrowRight size={15} />
                </a>
                <button onClick={scrollToAbout} className="btn-outline-white">
                  Pelajari Program
                </button>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="grid grid-cols-4 border border-white/10"
              >
                {stats.map((s, i) => (
                  <div
                    key={s.label}
                    className="py-4 px-4 sm:px-5 flex flex-col gap-1"
                    style={{
                      borderRight: i < 3 ? '1px solid rgba(255,255,255,0.07)' : 'none',
                    }}
                  >
                    <span
                      className="font-extrabold text-white text-xl sm:text-2xl leading-none"
                      style={{ fontFamily: JK }}
                    >
                      {s.n}
                    </span>
                    <span
                      className="text-[10px] leading-snug"
                      style={{ color: 'rgba(255,255,255,0.3)' }}
                    >
                      {s.label}
                    </span>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <div className="hidden lg:block relative h-[500px] xl:h-[560px]">

              <motion.span
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 flex items-center justify-center font-extrabold leading-none select-none pointer-events-none"
                style={{
                  fontFamily: JK,
                  fontSize: '14rem',
                  color: 'rgba(158,68,132,0.07)',
                  letterSpacing: '-0.04em',
                  zIndex: 0,
                }}
              >
                2026
              </motion.span>

              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4, type: 'spring', stiffness: 200 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-center"
              >
                <div
                  className="inline-block px-8 py-8 border"
                  style={{
                    borderColor: 'rgba(158,68,132,0.4)',
                    backgroundColor: 'rgba(158,68,132,0.08)',
                  }}
                >
                  <div
                    className="text-4xl font-extrabold leading-none mb-2"
                    style={{ fontFamily: JK, color: '#9e4484' }}
                  >
                    BEM
                  </div>
                  <div
                    className="text-[10px] tracking-[0.3em] uppercase font-semibold"
                    style={{ color: 'rgba(255,255,255,0.35)' }}
                  >
                    Universitas Indonesia
                  </div>
                  <div
                    className="w-12 h-px mx-auto my-4"
                    style={{ backgroundColor: 'rgba(158,68,132,0.4)' }}
                  />
                  <div
                    className="text-[11px] font-bold tracking-widest uppercase px-3 py-1.5"
                    style={{ backgroundColor: '#9e4484', color: '#ffffff' }}
                  >
                    Open Recruitment
                  </div>
                </div>

                {[
                  'top-[-6px] left-[-6px] border-t border-l',
                  'top-[-6px] right-[-6px] border-t border-r',
                  'bottom-[-6px] left-[-6px] border-b border-l',
                  'bottom-[-6px] right-[-6px] border-b border-r',
                ].map((cls) => (
                  <div
                    key={cls}
                    className={`absolute w-5 h-5 ${cls}`}
                    style={{ borderColor: '#9e4484' }}
                  />
                ))}
              </motion.div>

              {chips.map((chip, i) => {
                const angle = (i / chips.length) * 2 * Math.PI - Math.PI / 2
                const rx = 210
                const ry = 185
                const cx = 230
                const cy = 250
                const x = cx + rx * Math.cos(angle) - 64
                const y = cy + ry * Math.sin(angle) - 14

                return (
                  <motion.div
                    key={chip.text}
                    initial={{ opacity: 0, scale: 0.7, y: 0 }}
                    animate={{ opacity: 1, scale: 1, y: chip.floatY }}
                    transition={{
                      opacity: { duration: 0.4, delay: chip.delay },
                      scale: { duration: 0.4, delay: chip.delay, type: 'spring', stiffness: 250 },
                      y: {
                        delay: chip.delay + 0.5,
                        duration: chip.dur,
                        repeat: Infinity,
                        repeatType: 'mirror',
                        ease: 'easeInOut',
                      },
                    }}
                    className="absolute whitespace-nowrap"
                    style={{ left: x, top: y, zIndex: 5 }}
                  >
                    <span
                      className="text-[10px] font-semibold px-2.5 py-1.5 border"
                      style={{
                        fontFamily: JK,
                        color: 'rgba(255,255,255,0.55)',
                        borderColor: 'rgba(255,255,255,0.1)',
                        backgroundColor: 'rgba(255,255,255,0.03)',
                        letterSpacing: '0.03em',
                      }}
                    >
                      {chip.text}
                    </span>
                  </motion.div>
                )
              })}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, rotate: 360 }}
                transition={{
                  opacity: { duration: 1.2, delay: 0.3 },
                  rotate: { duration: 28, repeat: Infinity, ease: 'linear', delay: 0.3 },
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
                style={{ width: 340, height: 300, border: '1px solid rgba(158,68,132,0.15)' }}
              />
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, rotate: -360 }}
                transition={{
                  opacity: { duration: 1.2, delay: 0.5 },
                  rotate: { duration: 40, repeat: Infinity, ease: 'linear', delay: 0.5 },
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
                style={{ width: 460, height: 410, border: '1px dashed rgba(255,255,255,0.05)' }}
              />

            </div>

          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="relative z-10 pb-7 flex justify-center"
      >
        <button
          onClick={scrollToAbout}
          className="flex flex-col items-center gap-1.5 hover:opacity-50 transition-opacity"
          style={{ color: 'rgba(255,255,255,0.25)' }}
        >
          <span className="text-[9px] tracking-[0.2em] uppercase" style={{ fontFamily: JK }}>
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown size={15} />
          </motion.div>
        </button>
      </motion.div>

    </section>
  )
}
