import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Tentang', href: '#about' },
  { label: 'Mengapa', href: '#why-join' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Divisi', href: '#divisions' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)
      const sections = navLinks.map(l => l.href.replace('#', ''))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (href) => {
    setMobileOpen(false)
    const el = document.getElementById(href.replace('#', ''))
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const isDark = !scrolled

  return (
    <>
      <motion.nav
        initial={{ y: -64, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? '#ffffff' : 'transparent',
          borderBottom: scrolled ? '1px solid #e5e3e0' : '1px solid transparent',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-16">

            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center"
            >
              <svg
                viewBox="0 0 120 44"
                className="h-8 w-auto transition-colors duration-300"
                style={{ color: isDark ? '#ffffff' : '#9e4484' }}
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="BEM UI 2026"
              >
                <text
                  x="2" y="26"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  fontWeight="800"
                  fontSize="22"
                  letterSpacing="-0.5"
                  fill="currentColor"
                >BEM UI</text>
                <text
                  x="2" y="40"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  fontWeight="700"
                  fontSize="11"
                  letterSpacing="2"
                  fill="currentColor"
                  opacity="0.5"
                >2026</text>
              </svg>
            </button>

            <div className="hidden md:flex items-center">
              {navLinks.map((link) => {
                const id = link.href.replace('#', '')
                const isActive = activeSection === id
                return (
                  <button
                    key={link.href}
                    onClick={() => scrollTo(link.href)}
                    className="relative px-4 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer"
                    style={{
                      color: isActive
                        ? '#9e4484'
                        : isDark
                        ? 'rgba(255,255,255,0.7)'
                        : '#555555',
                    }}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-4 right-4 h-0.5"
                        style={{ backgroundColor: '#9e4484' }}
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.35 }}
                      />
                    )}
                  </button>
                )
              })}
            </div>

            <div className="hidden md:block">
              <button
                onClick={() => scrollTo('#apply')}
                className="btn-accent"
                style={{ padding: '9px 22px' }}
              >
                Daftar Sekarang
              </button>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 transition-colors"
              style={{ color: isDark ? '#ffffff' : '#111111' }}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 bg-white"
            style={{ borderBottom: '1px solid #e5e3e0' }}
          >
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-left py-3 text-sm font-medium text-ink-2 hover:text-accent transition-colors"
                  style={{ borderBottom: '1px solid #f0eeec' }}
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-4">
                <button
                  onClick={() => scrollTo('#apply')}
                  className="btn-accent w-full justify-center"
                >
                  Daftar Sekarang
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
