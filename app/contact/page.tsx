import type { Metadata } from 'next';
import Link from 'next/link';
import InquiryForm from '@/components/InquiryForm';
import SocialButtons from '@/components/SocialButtons';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaClock } from 'react-icons/fa';

export const metadata: Metadata = {
    title: 'Contact Us – Get in Touch with Bin Garments',
    description: 'Contact Bin Garments for uniform inquiries, custom quotes, and business partnerships. Call, email, or WhatsApp us — based in Veloor, Thrissur, Kerala.',
    keywords: ['contact bin garments', 'uniform supplier contact', 'garment manufacturer Kerala contact'],
};

const contactDetails = [
    {
        icon: FaPhone,
        title: 'Phone',
        lines: ['+91 98765 43210', '+91 97654 32109'],
        link: 'tel:+919876543210',
    },
    {
        icon: FaWhatsapp,
        title: 'WhatsApp',
        lines: ['+91 98765 43210', 'Available 9AM – 9PM IST'],
        link: 'https://wa.me/919876543210',
    },
    {
        icon: FaEnvelope,
        title: 'Email',
        lines: ['info@bingarments.com', 'sales@bingarments.com'],
        link: 'mailto:info@bingarments.com',
    },
    {
        icon: FaMapMarkerAlt,
        title: 'Address',
        lines: ['Veloor, Thrissur District', 'Kerala, India – 680601'],
        link: '#map',
    },
    {
        icon: FaClock,
        title: 'Business Hours',
        lines: ['Mon – Sat: 9:00 AM – 7:00 PM', 'Sunday: 10:00 AM – 2:00 PM'],
        link: null,
    },
];

export default function ContactPage() {
    return (
        <>
            {/* Page Hero */}
            <div className="page-hero">
                <div className="container-custom">
                    <div className="gold-tag" style={{ marginBottom: 12, justifyContent: 'center', display: 'flex' }}>Get in Touch</div>
                    <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#fff', fontWeight: 800, marginBottom: 16 }}>
                        Contact Us
                    </h1>
                    <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.05rem', fontFamily: 'Inter, sans-serif', maxWidth: 560, margin: '0 auto' }}>
                        Have a question or need a custom quote? Reach out and we'll respond within 24 hours.
                    </p>
                    <div style={{ marginTop: 24, display: 'flex', gap: 8, justifyContent: 'center', alignItems: 'center', fontSize: '0.85rem', fontFamily: 'Inter, sans-serif' }}>
                        <Link href="/" style={{ color: 'var(--gold)', textDecoration: 'none' }}>Home</Link>
                        <span style={{ color: 'rgba(255,255,255,0.4)' }}>›</span>
                        <span style={{ color: 'rgba(255,255,255,0.7)' }}>Contact</span>
                    </div>
                </div>
            </div>

            {/* Contact Info Cards */}
            <section style={{ background: 'var(--navy)', padding: '0 0 0' }}>
                <div className="container-custom">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: 0,
                        transform: 'translateY(50px)',
                        position: 'relative',
                        zIndex: 5,
                    }}>
                        {contactDetails.map((c, i) => (
                            <div key={i} style={{
                                background: i % 2 === 0 ? '#fff' : 'var(--off-white)',
                                padding: '32px 24px',
                                textAlign: 'center',
                                borderRight: '1px solid var(--border)',
                            }}>
                                <div style={{
                                    width: 52,
                                    height: 52,
                                    background: 'var(--navy)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 16px',
                                }}>
                                    <c.icon size={20} color="var(--gold)" />
                                </div>
                                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 10 }}>{c.title}</h3>
                                {c.lines.map((line, j) => (
                                    <p key={j} style={{ color: 'var(--text-gray)', fontSize: '0.88rem', fontFamily: 'Inter, sans-serif', lineHeight: 1.7 }}>{line}</p>
                                ))}
                                {c.link && (
                                    <a
                                        href={c.link}
                                        target={c.link.startsWith('http') ? '_blank' : undefined}
                                        rel={c.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                                        style={{
                                            display: 'inline-block',
                                            marginTop: 12,
                                            color: 'var(--gold)',
                                            fontSize: '0.82rem',
                                            fontWeight: 600,
                                            textDecoration: 'none',
                                            fontFamily: 'Inter, sans-serif',
                                        }}
                                    >
                                        {c.title === 'WhatsApp' ? 'Chat Now →' : c.title === 'Phone' ? 'Call Now →' : c.title === 'Email' ? 'Send Email →' : 'View Map →'}
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Form + Map */}
            <section className="section-pad" style={{ background: 'var(--warm-white)', paddingTop: 110 }}>
                <div className="container-custom">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 60 }}>
                        {/* Form */}
                        <div style={{ background: '#fff', padding: '48px 40px', borderRadius: 4, boxShadow: '0 4px 30px rgba(0,0,0,0.06)' }}>
                            <InquiryForm showTitle={true} />
                        </div>

                        {/* Map + Social */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                            {/* Google Map */}
                            <div id="map">
                                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.3rem', color: 'var(--navy)', marginBottom: 16 }}>Find Us on the Map</h3>
                                <div style={{ borderRadius: 4, overflow: 'hidden', border: '1px solid var(--border)' }}>
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7844.8!2d76.2!3d10.52!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba7ef2391e0e1bf%3A0xc3c6e0d9add8e0e!2sThrissur%2C%20Kerala!5e0!3m2!1sen!2sin!4v1234567890"
                                        width="100%"
                                        height="300"
                                        style={{ border: 0, display: 'block' }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        title="Bin Garments Location Map"
                                    />
                                </div>
                            </div>

                            {/* WhatsApp CTA */}
                            <a
                                href="https://wa.me/919876543210?text=Hello!%20I'd%20like%20to%20enquire%20about%20uniforms."
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 16,
                                    background: '#25d366',
                                    padding: '24px 28px',
                                    borderRadius: 4,
                                    textDecoration: 'none',
                                }}
                            >
                                <div style={{ width: 52, height: 52, background: 'rgba(255,255,255,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    <FaWhatsapp size={28} color="#fff" />
                                </div>
                                <div>
                                    <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', color: '#fff', fontWeight: 700 }}>Chat on WhatsApp</div>
                                    <div style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.85rem', fontFamily: 'Inter, sans-serif' }}>Quick replies, usually within minutes</div>
                                </div>
                            </a>

                            {/* Social Media */}
                            <div style={{ background: '#fff', padding: '28px 28px', borderRadius: 4, border: '1px solid var(--border)' }}>
                                <h4 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', color: 'var(--navy)', marginBottom: 20 }}>Follow Us</h4>
                                <SocialButtons />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
