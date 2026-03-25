import { useState } from 'react'
import { SectionWrapper, SectionTitle } from '../layout/SectionWrapper'
import { GlassCard } from '../ui/GlassCard'
import { SITE } from '../../utils/constants'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText(SITE.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    // EmailJS integration point — replace with your service/template IDs
    // await emailjs.send('SERVICE_ID', 'TEMPLATE_ID', form, 'PUBLIC_KEY')
    await new Promise(r => setTimeout(r, 1200))
    setSending(false)
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  const SOCIAL = [
    { label: 'GitHub', href: SITE.github, icon: '⬡', color: '#7C5CFF' },
    { label: 'LinkedIn', href: SITE.linkedin, icon: 'in', color: '#00D4FF' },
    { label: 'Email', href: `mailto:${SITE.email}`, icon: '@', color: '#FF6B6B' },
  ]

  return (
    <SectionWrapper id="contact">
      <SectionTitle
        label="Contact"
        title="Let's build something real"
        subtitle="Open to Agentic AI / ML Engineering roles. Available for full-time, internships, and project collaborations."
      />

      <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        {/* Left: links */}
        <div className="flex flex-col gap-6">
          {/* Email copy */}
          <GlassCard className="p-6" hover={false} glow>
            <div className="font-mono text-xs text-[#8A8FA8] mb-2 uppercase tracking-widest">Email</div>
            <div className="flex items-center justify-between gap-4">
              <span className="font-display text-white font-medium text-sm truncate">{SITE.email}</span>
              <button
                onClick={copyEmail}
                className="flex-shrink-0 px-4 py-2 rounded-xl border text-xs font-mono transition-all duration-200"
                style={
                  copied
                    ? { backgroundColor: '#1D9E7520', borderColor: '#1D9E7540', color: '#1D9E75' }
                    : { backgroundColor: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)', color: '#8A8FA8' }
                }
              >
                {copied ? '✓ Copied!' : 'Copy'}
              </button>
            </div>
          </GlassCard>

          {/* Social links */}
          <div className="flex flex-col gap-3">
            {SOCIAL.map(s => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl border border-white/[0.08] bg-white/[0.03] hover:border-opacity-50 hover:bg-white/[0.06] hover:-translate-y-0.5 transition-all group"
                style={{ '--hover-color': s.color }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0"
                  style={{ backgroundColor: s.color + '20', color: s.color }}
                >
                  {s.icon}
                </div>
                <div className="flex-1">
                  <div className="font-display text-sm font-medium text-white">{s.label}</div>
                </div>
                <span className="text-[#8A8FA8] group-hover:translate-x-1 transition-transform">→</span>
              </a>
            ))}
          </div>

          {/* Target companies */}
          <GlassCard className="p-5" hover={false}>
            <div className="font-mono text-xs text-[#7C5CFF] uppercase tracking-widest mb-3">Targeting</div>
            <div className="flex flex-wrap gap-2">
              {['Google India', 'Microsoft India', 'Sarvam AI', 'Krutrim', 'CRED', 'Razorpay', 'Amazon India', 'Flipkart'].map(c => (
                <span key={c} className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-[#8A8FA8]">
                  {c}
                </span>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Right: form */}
        <GlassCard className="p-7" hover={false}>
          {sent ? (
            <div className="flex flex-col items-center justify-center h-full min-h-[320px] text-center gap-4">
              <div className="text-5xl">✉️</div>
              <h3 className="font-display text-xl font-bold text-white">Message sent!</h3>
              <p className="text-[#8A8FA8] text-sm">I'll get back to you within 24 hours.</p>
              <button
                onClick={() => setSent(false)}
                className="mt-4 px-5 py-2.5 rounded-xl border border-white/20 text-sm font-mono text-[#8A8FA8] hover:text-white transition-colors"
              >
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <h3 className="font-display text-lg font-bold text-white">Send a message</h3>

              {[
                { name: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
                { name: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
              ].map(field => (
                <div key={field.name}>
                  <label className="block font-mono text-xs text-[#8A8FA8] mb-1.5 uppercase tracking-wider">{field.label}</label>
                  <input
                    type={field.type}
                    name={field.name}
                    value={form[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm font-body placeholder-[#8A8FA8]/50 focus:outline-none focus:border-[#7C5CFF]/50 focus:bg-white/[0.06] transition-all"
                  />
                </div>
              ))}

              <div>
                <label className="block font-mono text-xs text-[#8A8FA8] mb-1.5 uppercase tracking-wider">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="What are you building?"
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm font-body placeholder-[#8A8FA8]/50 focus:outline-none focus:border-[#7C5CFF]/50 focus:bg-white/[0.06] transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="w-full py-3.5 rounded-xl bg-[#7C5CFF] text-white font-display font-semibold text-sm hover:bg-[#6B4EE8] hover:shadow-lg hover:shadow-[#7C5CFF]/30 hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {sending ? 'Sending…' : 'Send Message →'}
              </button>

              <p className="text-center text-xs text-[#8A8FA8] font-mono">
                Or reach out directly at{' '}
                <a href={`mailto:${SITE.email}`} className="text-[#7C5CFF] hover:underline">{SITE.email}</a>
              </p>
            </form>
          )}
        </GlassCard>
      </div>
    </SectionWrapper>
  )
}
