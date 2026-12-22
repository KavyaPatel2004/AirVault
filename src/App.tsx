import { useState } from 'react'
import { ArrowRight, Check, LockKeyhole, Menu, ShieldCheck, X } from 'lucide-react'

const navLinks = ['Why AirVault', 'How it works', 'Security', 'Pricing']

function Logo() {
  return (
    <a className="logo" href="#" aria-label="AirVault home">
      <span className="logo-mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <path d="M16 3.5c-4.8 0-8.7 3.7-8.7 8.3 0 5.8 8.7 16.7 8.7 16.7S24.7 17.6 24.7 11.8c0-4.6-3.9-8.3-8.7-8.3Z" fill="currentColor" opacity=".18"/>
          <path d="M16 6.5c-3.3 0-6 2.5-6 5.7 0 4 6 11.5 6 11.5s6-7.5 6-11.5c0-3.2-2.7-5.7-6-5.7Z" fill="currentColor"/>
          <path d="m12.8 14.6 2.1-2.1 1.2 1.2 3.2-3.2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </span>
      <span>AirVault</span>
    </a>
  )
}

function Header({ onOpenModal }: { onOpenModal: () => void }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="header">
      <div className="container header-inner">
        <Logo />
        <nav className={open ? 'nav nav-open' : 'nav'} aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase().replaceAll(' ', '-')}`} onClick={() => setOpen(false)}>{link}</a>
          ))}
        </nav>
        <button className="button button-primary header-cta" type="button" onClick={onOpenModal}>
          Get started <ArrowRight size={17} />
        </button>
        <button className="menu-button" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}

function TextInput({ label, placeholder, type = 'text' }: { label: string; placeholder: string; type?: string }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input type={type} placeholder={placeholder} />
    </label>
  )
}

function Modal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close" type="button" aria-label="Close" onClick={onClose}><X size={20} /></button>
        <div className="modal-icon"><LockKeyhole size={24} /></div>
        <h2 id="modal-title">Start storing with confidence</h2>
        <p>Enter your details and we’ll help you find the right AirVault plan.</p>
        <form onSubmit={(event) => { event.preventDefault(); onClose() }}>
          <TextInput label="Work email" type="email" placeholder="you@company.com" />
          <TextInput label="Company name" placeholder="Your company" />
          <button className="button button-primary modal-submit" type="submit">Continue <ArrowRight size={17} /></button>
        </form>
      </div>
    </div>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div>
          <Logo />
          <p>Private, secure cloud storage built for modern teams.</p>
        </div>
        <div className="footer-links">
          <div><h3>Product</h3><a href="#why-airvault">Why AirVault</a><a href="#pricing">Pricing</a><a href="#security">Security</a></div>
          <div><h3>Company</h3><a href="#about">About</a><a href="#careers">Careers</a><a href="#contact">Contact</a></div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 AirVault. All rights reserved.</span>
        <span>Guildford, UK · ABN 18 923 487 215</span>
        <div><a href="#privacy">Privacy</a><a href="#terms">Terms</a></div>
      </div>
    </footer>
  )
}

function App() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <Header onOpenModal={() => setModalOpen(true)} />
      <main>
        <section className="hero-section" id="why-airvault">
          <div className="hero-glow" />
          <div className="container hero-content">
            <div className="hero-copy">
              <div className="eyebrow"><ShieldCheck size={16} /> Secure cloud storage</div>
              <h1>Your files, <span>always protected.</span></h1>
              <p>AirVault keeps your team’s most important work encrypted, organised, and within reach—wherever work happens.</p>
              <div className="hero-actions">
                <button className="button button-primary" type="button" onClick={() => setModalOpen(true)}>Start for free <ArrowRight size={18} /></button>
                <a className="button button-secondary" href="#how-it-works">See how it works</a>
              </div>
              <div className="trust-row">
                <span><Check size={15} /> 14-day free trial</span>
                <span><Check size={15} /> No credit card</span>
              </div>
            </div>
            <div className="product-preview" aria-label="AirVault file dashboard preview">
              <div className="preview-top">
                <div className="preview-brand"><span className="mini-mark"><LockKeyhole size={13} /></span> AirVault</div>
                <div className="preview-avatar">AV</div>
              </div>
              <div className="preview-body">
                <aside>
                  <span className="side-active">All files</span>
                  <span>Shared</span>
                  <span>Recent</span>
                  <span>Trash</span>
                </aside>
                <div className="files">
                  <div className="files-head"><div><span>All files</span><small>24 items</small></div><button type="button">+ Upload</button></div>
                  <div className="file-row file-header"><span>Name</span><span>Modified</span><span>Size</span></div>
                  {[
                    ['Brand guidelines', 'Today, 10:24', '12 MB'],
                    ['Campaign assets', 'Yesterday', '248 MB'],
                    ['Quarterly report', '18 Dec 2026', '8 MB'],
                    ['Product roadmap', '16 Dec 2026', '4 MB'],
                  ].map((file, index) => (
                    <div className="file-row" key={file[0]}>
                      <span><i className={`file-icon file-${index + 1}`} />{file[0]}</span><span>{file[1]}</span><span>{file[2]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="container">
            <div className="section-heading">
              <span>Simple by design</span>
              <h2>Everything you need. Nothing you don’t.</h2>
            </div>
            <div className="feature-grid">
              {[
                ['01', 'Upload securely', 'Add files in seconds with end-to-end protection.'],
                ['02', 'Organise together', 'Keep work structured and easy for every team to find.'],
                ['03', 'Share with control', 'Choose exactly who can view, edit, or download.'],
              ].map(([number, title, text]) => (
                <article key={title}><span className="feature-number">{number}</span><h3>{title}</h3><p>{text}</p></article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <button className="sticky-cta" type="button" onClick={() => setModalOpen(true)}>Get started <ArrowRight size={16} /></button>
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}

export default App
