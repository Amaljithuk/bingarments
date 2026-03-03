import type { Metadata } from 'next';
import Link from 'next/link';
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import { HiOutlineUser, HiOutlineOfficeBuilding, HiOutlinePhone, HiOutlineMail, HiOutlineClock, HiOutlineChat } from 'react-icons/hi';

export const metadata: Metadata = {
    title: 'Get a Free Quote – Custom Uniform Pricing',
    description: 'Request a free custom quote from Bin Garments. Tell us your uniform requirements, quantity, and timeline — we\'ll get back to you within 24 hours with detailed pricing.',
    keywords: ['uniform quote', 'custom uniform pricing', 'bulk uniform order', 'free uniform quote India'],
};

const serviceTypes = [
    'Corporate / Office Uniforms',
    'Hotel & Hospitality Wear',
    'Medical / Scrubs & Lab Coats',
    'School / Institution Uniforms',
    'Industrial / Safety Workwear',
    'Sports Jerseys & Team Kits',
    'Custom Embroidery & Logo Printing',
    'Promotional Merchandise',
    'Other / Multiple Categories',
];

const quantityRanges = [
    '20 – 50 pieces',
    '51 – 100 pieces',
    '101 – 500 pieces',
    '501 – 1,000 pieces',
    '1,000+ pieces',
    'Not sure yet',
];

const processsteps = [
    { num: '01', title: 'Submit Your Brief', desc: 'Fill in the form with your requirements — type, quantity, fabric preferences, and deadline.' },
    { num: '02', title: 'Consultation Call', desc: 'Our team will contact you within 24 hours to understand your exact needs and discuss options.' },
    { num: '03', title: 'Design & Sample', desc: 'We prepare a design mockup and fabric swatch for approval before production.' },
    { num: '04', title: 'Production & Delivery', desc: 'After approval, we manufacture your order and deliver to your doorstep on schedule.' },
];

export default function QuotePage() {
    return (
        <>
            {/* Page Hero */}
            <div className="page-hero">
                <div className="container-custom">
                    <div className="gold-tag" style={{ marginBottom: 12, justifyContent: 'center', display: 'flex' }}>Free Consultation</div>
                    <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#fff', fontWeight: 800, marginBottom: 16 }}>
                        Request a Free Quote
                    </h1>
                    <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.05rem', fontFamily: 'Inter, sans-serif', maxWidth: 580, margin: '0 auto' }}>
                        Tell us your requirements and we'll come back with a detailed, competitive quote within 24 hours.
                    </p>
                    <div style={{ marginTop: 24, display: 'flex', gap: 8, justifyContent: 'center', alignItems: 'center', fontSize: '0.85rem', fontFamily: 'Inter, sans-serif' }}>
                        <Link href="/" style={{ color: 'var(--gold)', textDecoration: 'none' }}>Home</Link>
                        <span style={{ color: 'rgba(255,255,255,0.4)' }}>›</span>
                        <span style={{ color: 'rgba(255,255,255,0.7)' }}>Get a Quote</span>
                    </div>
                </div>
            </div>

            {/* Process Steps */}
            <section style={{ background: 'var(--navy)', padding: '60px 0' }}>
                <div className="container-custom">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 0 }}>
                        {processsteps.map((step, i) => (
                            <div key={i} style={{
                                padding: '32px 28px',
                                borderRight: i < processsteps.length - 1 ? '1px solid rgba(255,255,255,0.1)' : 'none',
                                textAlign: 'center',
                            }}>
                                <div style={{
                                    fontFamily: 'Playfair Display, serif',
                                    fontSize: '2.5rem',
                                    fontWeight: 800,
                                    color: 'var(--gold)',
                                    opacity: 0.4,
                                    lineHeight: 1,
                                    marginBottom: 12,
                                }}>{step.num}</div>
                                <h3 style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, color: '#fff', fontSize: '1rem', marginBottom: 10 }}>{step.title}</h3>
                                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', lineHeight: 1.7, fontFamily: 'Inter, sans-serif' }}>{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quote Form */}
            <section className="section-pad" style={{ background: 'var(--warm-white)' }}>
                <div className="container-custom">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 60, alignItems: 'start' }}>
                        {/* Form */}
                        <div style={{ background: '#fff', padding: '48px 40px', borderRadius: 4, boxShadow: '0 4px 30px rgba(0,0,0,0.07)' }}>
                            <div style={{ marginBottom: 32 }}>
                                <div className="gold-tag" style={{ marginBottom: 12 }}>Your Requirements</div>
                                <h2 className="section-heading" style={{ marginBottom: 12 }}>Fill in the Details</h2>
                                <div className="divider-gold" style={{ marginBottom: 16 }} />
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                                {/* Row 1 */}
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                    <div>
                                        <label className="form-label">
                                            <HiOutlineUser style={{ display: 'inline', marginRight: 6 }} />Contact Name *
                                        </label>
                                        <input className="form-input" type="text" placeholder="Your full name" />
                                    </div>
                                    <div>
                                        <label className="form-label">
                                            <HiOutlineOfficeBuilding style={{ display: 'inline', marginRight: 6 }} />Company / Institution *
                                        </label>
                                        <input className="form-input" type="text" placeholder="Company or school name" />
                                    </div>
                                </div>

                                {/* Row 2 */}
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                    <div>
                                        <label className="form-label">
                                            <HiOutlinePhone style={{ display: 'inline', marginRight: 6 }} />Phone / WhatsApp *
                                        </label>
                                        <input className="form-input" type="tel" placeholder="+91 98765 43210" />
                                    </div>
                                    <div>
                                        <label className="form-label">
                                            <HiOutlineMail style={{ display: 'inline', marginRight: 6 }} />Email
                                        </label>
                                        <input className="form-input" type="email" placeholder="you@company.com" />
                                    </div>
                                </div>

                                {/* Service Type */}
                                <div>
                                    <label className="form-label">Uniform / Service Type *</label>
                                    <select className="form-input" defaultValue="">
                                        <option value="" disabled>Select service type...</option>
                                        {serviceTypes.map((s) => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </div>

                                {/* Quantity + Deadline */}
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                    <div>
                                        <label className="form-label">Quantity Required *</label>
                                        <select className="form-input" defaultValue="">
                                            <option value="" disabled>Select quantity range...</option>
                                            {quantityRanges.map((q) => <option key={q} value={q}>{q}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="form-label">
                                            <HiOutlineClock style={{ display: 'inline', marginRight: 6 }} />Required Timeline
                                        </label>
                                        <input className="form-input" type="text" placeholder="e.g. Within 2 weeks" />
                                    </div>
                                </div>

                                {/* Budget */}
                                <div>
                                    <label className="form-label">Approximate Budget (Optional)</label>
                                    <input className="form-input" type="text" placeholder="e.g. ₹50,000 – ₹1,00,000" />
                                </div>

                                {/* Details */}
                                <div>
                                    <label className="form-label">
                                        <HiOutlineChat style={{ display: 'inline', marginRight: 6 }} />Additional Details *
                                    </label>
                                    <textarea
                                        className="form-input"
                                        rows={5}
                                        placeholder="Describe your requirements: fabric preference, colour, specific design, logo placement, any reference images etc."
                                        style={{ resize: 'vertical' }}
                                    />
                                </div>

                                {/* Upload placeholder */}
                                <div>
                                    <label className="form-label">Attach Reference File (Optional)</label>
                                    <div style={{
                                        border: '2px dashed var(--border)',
                                        borderRadius: 4,
                                        padding: '24px',
                                        textAlign: 'center',
                                        cursor: 'pointer',
                                        background: '#fafafa',
                                    }}>
                                        <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>📎</div>
                                        <p style={{ color: 'var(--text-gray)', fontSize: '0.85rem', fontFamily: 'Inter, sans-serif' }}>
                                            Click to upload or drag & drop<br />
                                            <span style={{ fontSize: '0.75rem' }}>JPG, PNG, PDF up to 10MB</span>
                                        </p>
                                    </div>
                                </div>

                                {/* Captcha */}
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 12,
                                    padding: '14px 18px',
                                    border: '1.5px solid var(--border)',
                                    borderRadius: 4,
                                    background: '#fafafa',
                                }}>
                                    <input type="checkbox" id="captcha-quote" style={{ width: 20, height: 20, accentColor: 'var(--gold)', cursor: 'pointer' }} />
                                    <label htmlFor="captcha-quote" style={{ fontSize: '0.95rem', color: 'var(--text-gray)', cursor: 'pointer', fontFamily: 'Inter, sans-serif', flexGrow: 1 }}>
                                        I'm not a robot
                                    </label>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontSize: '0.7rem', color: '#999', fontFamily: 'Inter, sans-serif' }}>reCAPTCHA</div>
                                        <div style={{ fontSize: '0.6rem', color: '#bbb', fontFamily: 'Inter, sans-serif' }}>Privacy · Terms</div>
                                    </div>
                                </div>

                                <button className="btn-primary" style={{ justifyContent: 'center', width: '100%', fontSize: '1rem', padding: '16px 32px' }}>
                                    Submit My Quote Request <FaArrowRight size={14} />
                                </button>
                            </div>
                        </div>

                        {/* Sidebar Info */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
                            {/* Why get a quote */}
                            <div style={{ background: 'var(--navy)', padding: '36px 32px', borderRadius: 4 }}>
                                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.3rem', color: '#fff', fontWeight: 700, marginBottom: 20 }}>
                                    Why Choose Bin Garments?
                                </h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                    {[
                                        'Minimum order from just 20 pieces',
                                        'Free design consultation included',
                                        'Sample approval before bulk production',
                                        'On-time delivery guaranteed',
                                        'Competitive trade pricing',
                                        'Exports to India & Gulf countries',
                                        'ISO-quality manufacturing facility',
                                    ].map((item) => (
                                        <div key={item} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                                            <FaCheckCircle size={16} color="var(--gold)" style={{ flexShrink: 0, marginTop: 2 }} />
                                            <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem', fontFamily: 'Inter, sans-serif', lineHeight: 1.5 }}>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Quick Contact */}
                            <div style={{ background: '#fff', padding: '32px', borderRadius: 4, border: '1px solid var(--border)' }}>
                                <h4 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', color: 'var(--navy)', marginBottom: 20 }}>Prefer to Talk?</h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                    <a href="tel:+919876543210" style={{
                                        display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px',
                                        background: 'var(--warm-white)', borderRadius: 4, textDecoration: 'none',
                                        border: '1px solid var(--border)',
                                    }}>
                                        <HiOutlinePhone size={20} color="var(--navy)" />
                                        <div>
                                            <div style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '0.85rem', fontFamily: 'Inter, sans-serif' }}>Call Us Now</div>
                                            <div style={{ color: 'var(--text-gray)', fontSize: '0.82rem', fontFamily: 'Inter, sans-serif' }}>+91 98765 43210</div>
                                        </div>
                                    </a>
                                    <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" style={{
                                        display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px',
                                        background: '#e8faf0', borderRadius: 4, textDecoration: 'none',
                                        border: '1px solid #c3e6cb',
                                    }}>
                                        <div style={{ width: 32, height: 32, background: '#25d366', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: 700, color: '#1a7c4b', fontSize: '0.85rem', fontFamily: 'Inter, sans-serif' }}>WhatsApp Chat</div>
                                            <div style={{ color: 'var(--text-gray)', fontSize: '0.82rem', fontFamily: 'Inter, sans-serif' }}>Quick responses guaranteed</div>
                                        </div>
                                    </a>
                                </div>
                            </div>

                            {/* Image */}
                            <img
                                src="https://images.unsplash.com/photo-1542744094-3a31f272c490?w=600&q=75&fit=crop"
                                alt="Bin Garments quality uniforms"
                                style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 4 }}
                                loading="lazy"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
