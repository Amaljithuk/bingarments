'use client';
import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const quickLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/services', label: 'Services' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact Us' },
    { href: '/quote', label: 'Get a Quote' },
];

const services = [
    'Corporate Uniforms',
    'Hotel & Hospitality Wear',
    'Medical Uniforms',
    'School Uniforms',
    'Industrial Workwear',
    'Sports Jerseys',
    'Custom Embroidery',
];

export default function Footer() {
    return (
        <footer style={{ background: 'var(--navy)', color: '#fff' }}>
            {/* Main Footer */}
            <div className="container-custom" style={{ padding: '70px 24px 50px' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: 48,
                }}>
                    {/* About Column */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                            <div style={{
                                width: 44,
                                height: 44,
                                background: 'var(--gold)',
                                borderRadius: 4,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontFamily: 'Playfair Display, serif',
                                fontWeight: 800,
                                fontSize: '1.2rem',
                                color: 'var(--navy)',
                                flexShrink: 0,
                            }}>BG</div>
                            <div>
                                <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '1.1rem', color: '#fff' }}>Bin Garments</div>
                                <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', fontFamily: 'Inter, sans-serif' }}>Premium Uniforms</div>
                            </div>
                        </div>
                        <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: 24, fontFamily: 'Inter, sans-serif' }}>
                            Bin Garments is a trusted manufacturer and supplier of premium uniforms and workwear, serving businesses across India and the Gulf region with quality craftsmanship and timely delivery.
                        </p>
                        {/* Social Media */}
                        <div style={{ display: 'flex', gap: 12 }}>
                            {[
                                { icon: FaFacebookF, href: '#', label: 'Facebook' },
                                { icon: FaInstagram, href: '#', label: 'Instagram' },
                                { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' },
                                { icon: FaYoutube, href: '#', label: 'YouTube' },
                                { icon: FaWhatsapp, href: 'https://wa.me/919876543210', label: 'WhatsApp' },
                            ].map(({ icon: Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    style={{
                                        width: 36,
                                        height: 36,
                                        borderRadius: '50%',
                                        border: '1px solid rgba(255,255,255,0.2)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'rgba(255,255,255,0.65)',
                                        textDecoration: 'none',
                                        transition: 'all 0.3s ease',
                                    }}
                                    onMouseOver={(e) => {
                                        (e.currentTarget as HTMLAnchorElement).style.background = 'var(--gold)';
                                        (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--gold)';
                                        (e.currentTarget as HTMLAnchorElement).style.color = 'var(--navy)';
                                    }}
                                    onMouseOut={(e) => {
                                        (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
                                        (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.2)';
                                        (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.65)';
                                    }}
                                >
                                    <Icon size={15} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', color: '#fff', fontWeight: 600, marginBottom: 20 }}>Quick Links</h4>
                        <div style={{ width: 40, height: 2, background: 'var(--gold)', marginBottom: 20 }} />
                        {quickLinks.map((link) => (
                            <Link key={link.href} href={link.href} className="footer-link">
                                › {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Services */}
                    <div>
                        <h4 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', color: '#fff', fontWeight: 600, marginBottom: 20 }}>Our Services</h4>
                        <div style={{ width: 40, height: 2, background: 'var(--gold)', marginBottom: 20 }} />
                        {services.map((s) => (
                            <Link key={s} href="/services" className="footer-link">
                                › {s}
                            </Link>
                        ))}
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', color: '#fff', fontWeight: 600, marginBottom: 20 }}>Contact Info</h4>
                        <div style={{ width: 40, height: 2, background: 'var(--gold)', marginBottom: 20 }} />
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            {[
                                { icon: FaMapMarkerAlt, text: 'Veloor, Thrissur\nKerala, India - 680601' },
                                { icon: FaPhone, text: '+91 98765 43210' },
                                { icon: FaEnvelope, text: 'info@bingarments.com' },
                                { icon: FaWhatsapp, text: 'WhatsApp: +91 98765 43210' },
                            ].map(({ icon: Icon, text }, i) => (
                                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                                    <div style={{
                                        width: 34,
                                        height: 34,
                                        background: 'rgba(201,168,76,0.15)',
                                        borderRadius: 4,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0,
                                    }}>
                                        <Icon size={14} color="var(--gold)" />
                                    </div>
                                    <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.88rem', lineHeight: 1.6, fontFamily: 'Inter, sans-serif', whiteSpace: 'pre-line' }}>
                                        {text}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Google Map */}
                        <div style={{ marginTop: 24, borderRadius: 4, overflow: 'hidden' }}>
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3926.5!2d76.21!3d10.52!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDMxJzEyLjAiTiA3NsKwMTInMzYuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                                width="100%"
                                height="160"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Bin Garments Location"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Copyright Bar */}
            <div style={{
                borderTop: '1px solid rgba(255,255,255,0.08)',
                padding: '20px 24px',
            }}>
                <div className="container-custom" style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 12,
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}>
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', fontFamily: 'Inter, sans-serif' }}>
                        © 2026 Bin Garments. All Rights Reserved.
                    </p>
                    <div style={{ display: 'flex', gap: 20 }}>
                        {['Privacy Policy', 'Terms of Service', 'Sitemap'].map((item) => (
                            <Link
                                key={item}
                                href="#"
                                style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', textDecoration: 'none', fontFamily: 'Inter, sans-serif', transition: 'color 0.2s' }}
                            >
                                {item}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
