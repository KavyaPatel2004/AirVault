import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  Box,
  Check,
  ChevronDown,
  CircleHelp,
  Fan,
  Mail,
  MapPin,
  PackageCheck,
  Phone,
  Search,
  Snowflake,
  Truck,
  User,
  Wind,
  Wrench,
} from 'lucide-react'
import {
  Button,
  Footer,
  Header,
  Input,
  Modal,
  StickyCallButton,
} from './components'
import type { NavLinkItem } from './components'
import './App.css'

const navLinks: NavLinkItem[] = [
  { label: 'Products', href: '#products' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Delivery', href: '#delivery' },
  { label: 'About us', href: '#about' },
]

const footerNavLinks: NavLinkItem[] = [
  { label: 'Product range', href: '#products' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Delivery', href: '#delivery' },
]

const categories = [
  {
    name: 'Air filtration',
    detail: 'Filter media, panel filters & more',
    icon: <Wind aria-hidden="true" />,
    className: 'category-blue',
  },
  {
    name: 'Compressors',
    detail: 'Reliable parts for every repair',
    icon: <Snowflake aria-hidden="true" />,
    className: 'category-orange',
  },
  {
    name: 'Fan motors',
    detail: 'Motors, blades & run capacitors',
    icon: <Fan aria-hidden="true" />,
    className: 'category-green',
  },
  {
    name: 'Refrigeration',
    detail: 'Brassware, fittings & components',
    icon: <Wrench aria-hidden="true" />,
    className: 'category-lilac',
  },
]

interface EnquiryFormState {
  fullName: string
  email: string
  phone: string
}

const initialFormState: EnquiryFormState = {
  fullName: '',
  email: '',
  phone: '',
}

function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [form, setForm] = useState<EnquiryFormState>(initialFormState)
  const [formErrors, setFormErrors] = useState<Partial<EnquiryFormState>>({})
  const [submitted, setSubmitted] = useState(false)

  const visibleCategories = categories.filter((category) =>
    `${category.name} ${category.detail}`.toLowerCase().includes(search.toLowerCase()),
  )

  const openModal = () => {
    setFormErrors({})
    setSubmitted(false)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const errors: Partial<EnquiryFormState> = {}
    if (!form.fullName.trim()) {
      errors.fullName = 'Please enter your name.'
    }
    if (!form.email.trim() || !form.email.includes('@')) {
      errors.email = 'Please enter a valid trade email address.'
    }
    if (!form.phone.trim()) {
      errors.phone = 'Please enter a contact phone number.'
    }

    setFormErrors(errors)
    if (Object.keys(errors).length === 0) {
      setSubmitted(true)
    }
  }

  return (
    <>
      <Header
        brandName="AirVault"
        navLinks={navLinks}
        secondaryActionLabel="Trade account"
        onSecondaryAction={openModal}
        ctaLabel="Get trade access"
        onCtaClick={openModal}
      />

      <main>
        <section className="hero-section" id="home">
          <div className="hero-orb hero-orb-one" />
          <div className="hero-orb hero-orb-two" />
          <div className="container hero-content">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="eyebrow-dot" /> Your HVAC trade supply, upgraded
              </div>
              <h1>
                Keep the air moving.
                <br />
                <span>We’ll get the parts.</span>
              </h1>
              <p>
                HVAC essentials for licensed Australian tradespeople. Find the parts you need,
                place orders with ease, and get back to the job.
              </p>
              <div className="hero-actions">
                <Button
                  label="Explore products"
                  href="#products"
                  rightIcon={<ArrowRight size={17} aria-hidden="true" />}
                  className="w-full sm:w-auto"
                />
                <Button
                  label="How AirVault works"
                  href="#how-it-works"
                  variant="secondary"
                  className="w-full sm:w-auto"
                />
              </div>
              <div className="hero-trust">
                <span>
                  <Check size={15} /> Trade-focused range
                </span>
                <span>
                  <Check size={15} /> Australia-wide dispatch
                </span>
              </div>
            </div>

            <div className="hero-visual" aria-label="AirVault HVAC parts ordering preview">
              <div className="visual-topline">
                <span className="visual-status">
                  <i /> Trade supply, at a glance
                </span>
                <span className="visual-menu">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <div className="visual-heading">
                <span>THE AIRVAULT RANGE</span>
                <h2>
                  Parts for the work
                  <br />
                  you do every day.
                </h2>
              </div>
              <div className="visual-products">
                <div className="visual-product product-filter">
                  <span className="visual-product-icon">
                    <Wind size={28} />
                  </span>
                  <span>
                    <b>Filter media</b>
                    <small>Clean air starts here</small>
                  </span>
                  <ArrowRight size={16} />
                </div>
                <div className="visual-product product-compressor">
                  <span className="visual-product-icon">
                    <Snowflake size={27} />
                  </span>
                  <span>
                    <b>Compressors</b>
                    <small>Reliable replacements</small>
                  </span>
                  <ArrowRight size={16} />
                </div>
                <div className="visual-product product-motors">
                  <span className="visual-product-icon">
                    <Fan size={27} />
                  </span>
                  <span>
                    <b>Fan motors</b>
                    <small>Built for the long run</small>
                  </span>
                  <ArrowRight size={16} />
                </div>
              </div>
              <div className="visual-footer">
                <PackageCheck size={17} /> Ready for your next service call
              </div>
              <div className="floating-delivery">
                <Truck size={19} />
                <span>
                  <b>Dispatch made easy</b>
                  <small>Australia Post & StarTrack</small>
                </span>
              </div>
            </div>
          </div>
          <a className="scroll-cue" href="#products">
            Scroll to explore <ArrowDown size={15} />
          </a>
        </section>

        <section className="range-section" id="products">
          <div className="container">
            <div className="range-heading">
              <div>
                <span className="section-kicker">The right part, faster</span>
                <h2>Built around your trade.</h2>
                <p>Everyday HVAC and refrigeration essentials, all in one place.</p>
              </div>
              <Input
                type="search"
                label="Search product categories"
                hideLabel
                placeholder="Search parts or categories"
                value={search}
                onChange={setSearch}
                icon={<Search size={18} />}
                className="w-full md:w-[320px] shrink-0"
              />
            </div>

            {visibleCategories.length > 0 ? (
              <div className="category-grid">
                {visibleCategories.map((category) => (
                  <a className="category-card" href="#contact" key={category.name}>
                    <span className={`category-icon ${category.className}`}>{category.icon}</span>
                    <span className="category-card-copy">
                      <b>{category.name}</b>
                      <small>{category.detail}</small>
                    </span>
                    <span className="category-arrow">
                      <ArrowRight size={17} />
                    </span>
                  </a>
                ))}
              </div>
            ) : (
              <div className="empty-search">
                <CircleHelp size={20} /> No matching categories. Try a different search.
              </div>
            )}

            <div className="range-note">
              <Box size={17} /> Need a specific part? Our team can help you find it.
            </div>
          </div>
        </section>

        <section className="process-section" id="how-it-works">
          <div className="container process-layout">
            <div className="process-intro">
              <span className="section-kicker">Less chasing. More doing.</span>
              <h2>From parts search to dispatch, without the runaround.</h2>
              <p>
                AirVault brings the traditional trade counter experience into a straightforward
                digital flow.
              </p>
              <Button
                label="Learn about trade access"
                onClick={openModal}
                variant="text"
                rightIcon={<ArrowRight size={16} aria-hidden="true" />}
              />
            </div>

            <div className="steps">
              <article className="step-card">
                <span className="step-number">01</span>
                <span className="step-icon">
                  <Search size={20} />
                </span>
                <div>
                  <h3>Find what you need</h3>
                  <p>Browse a practical range of HVAC, filtration and refrigeration parts.</p>
                </div>
              </article>
              <article className="step-card">
                <span className="step-number">02</span>
                <span className="step-icon">
                  <BadgeCheck size={20} />
                </span>
                <div>
                  <h3>Order as a trade customer</h3>
                  <p>Designed around licensed tradespeople and trade pricing.</p>
                </div>
              </article>
              <article className="step-card">
                <span className="step-number">03</span>
                <span className="step-icon">
                  <Truck size={20} />
                </span>
                <div>
                  <h3>Get it moving</h3>
                  <p>Orders are set up for dispatch with Australia Post and StarTrack.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="delivery-section" id="delivery">
          <div className="container delivery-card">
            <div className="delivery-icon">
              <Truck size={26} />
            </div>
            <div>
              <span className="section-kicker">Local knowledge. National reach.</span>
              <h2>From Guildford to your worksite.</h2>
              <p>
                Advanced Air Parts is based in Guildford, NSW, with delivery workflows designed for
                Australian trades.
              </p>
            </div>
            <div className="delivery-partners">
              <span>Dispatch partners</span>
              <strong>
                Australia Post <i>·</i> StarTrack
              </strong>
            </div>
            <ChevronDown className="delivery-chevron" size={18} aria-hidden="true" />
          </div>
        </section>

        <section className="contact-strip" id="contact">
          <div className="container contact-inner">
            <div>
              <span className="section-kicker">Here to help keep you working</span>
              <h2>Need help finding a part?</h2>
            </div>
            <Button
              label="Get trade information"
              onClick={openModal}
              rightIcon={<ArrowRight size={17} aria-hidden="true" />}
            />
          </div>
        </section>
      </main>

      <Footer
        brandName="AirVault"
        navLinks={footerNavLinks}
        companyName="Advanced Air Parts Pty Ltd"
        address="Guildford, NSW 2161, Australia"
        supportHref="#contact"
        supportLabel="Trade support"
      />

      <StickyCallButton
        label="Trade support"
        href="#contact"
        ariaLabel="Trade support information"
      />

      <Modal
        open={modalOpen}
        onClose={closeModal}
        icon={<BadgeCheck size={24} aria-hidden="true" />}
        eyebrow="For licensed Australian trades"
        title={submitted ? 'Preview enquiry captured' : 'Trade ordering, made simpler.'}
      >
        {submitted ? (
          <div className="space-y-4">
            <p className="m-0">
              Thanks, <strong className="text-navy">{form.fullName}</strong>. This UI preview has
              validated your details locally — no API request is connected in this task.
            </p>
            <div className="flex items-start gap-2.5 rounded-[8px] border border-[#dce8e0] bg-[#f4f8f5] p-3.5 text-xs text-[#4b6159]">
              <MapPin size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-trade" />
              <span>
                <strong className="text-navy">Advanced Air Parts Pty Ltd</strong>
                <br />
                Guildford, NSW 2161
              </span>
            </div>
            <div className="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row sm:justify-end">
              <Button
                label="Edit details"
                variant="secondary"
                onClick={() => setSubmitted(false)}
              />
              <Button
                label="Browse product range"
                href="#products"
                onClick={closeModal}
                rightIcon={<ArrowRight size={16} aria-hidden="true" />}
              />
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <p className="m-0">
              AirVault brings product availability, trade pricing and dispatch updates together.
              Enter your details below to preview the shared trade access form.
            </p>

            <Input
              label="Full name"
              name="fullName"
              placeholder="e.g. Jordan Smith"
              value={form.fullName}
              onChange={(value) => setForm((prev) => ({ ...prev, fullName: value }))}
              error={formErrors.fullName}
              required
              autoComplete="name"
              icon={<User size={16} />}
            />

            <Input
              label="Trade email"
              name="email"
              type="email"
              placeholder="you@company.com.au"
              value={form.email}
              onChange={(value) => setForm((prev) => ({ ...prev, email: value }))}
              error={formErrors.email}
              required
              autoComplete="email"
              icon={<Mail size={16} />}
            />

            <Input
              label="Phone number"
              name="phone"
              type="tel"
              placeholder="04XX XXX XXX"
              value={form.phone}
              onChange={(value) => setForm((prev) => ({ ...prev, phone: value }))}
              error={formErrors.phone}
              helperText="Guildford dispatch & trade desk — preview only (no API connected)."
              required
              autoComplete="tel"
              icon={<Phone size={16} />}
            />

            <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:justify-end">
              <Button label="Cancel" variant="secondary" onClick={closeModal} />
              <Button
                type="submit"
                label="Request trade access"
                rightIcon={<ArrowRight size={16} aria-hidden="true" />}
              />
            </div>
          </form>
        )}
      </Modal>
    </>
  )
}

export default App
