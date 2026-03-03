import type { Metadata } from 'next';
import Link from 'next/link';
import { FaArrowRight, FaCheckCircle, FaAward, FaTruck, FaUsers, FaHeart } from 'react-icons/fa';

export const metadata: Metadata = {
    title: 'About Us – Our Story & Mission',
    description: 'Learn about Bin Garments – a trusted uniform manufacturer from Kerala, India, with 12+ years of excellence serving corporate, hospitality, and institutional clients.',
    keywords: ['about bin garments', 'uniform manufacturer Kerala', 'garment company India'],
};

const milestones = [
    { year: '2012', title: 'Founded in Veloor', desc: 'Bin Garments was established in Veloor, Thrissur, with a focus on quality school uniforms.' },
    { year: '2015', title: 'Expanded to Corporate Wear', desc: 'Onboarded first major corporate clients across Ernakulam and Thrissur districts.' },
    { year: '2018', title: 'Gulf Market Entry', desc: 'Began exporting premium uniforms to UAE, Qatar, and Bahrain-based hospitality groups.' },
    { year: '2021', title: 'New Production Facility', desc: 'Moved to a 10,000 sq ft dedicated manufacturing plant, tripling production capacity.' },
    { year: '2024', title: '500+ Clients Milestone', desc: 'Celebrated servicing over 500 business clients across 20+ countries worldwide.' },
];

const values = [
    { icon: FaAward, title: 'Quality First', desc: 'Every garment passes a 12-point quality inspection before shipment.' },
    { icon: FaTruck, title: 'Timely Delivery', desc: 'We honour our commitments. On-time delivery is non-negotiable for us.' },
    { icon: FaUsers, title: 'Client-Centric', desc: 'From design consultation to after-delivery support, the client is our priority.' },
    { icon: FaHeart, title: 'Ethical Manufacturing', desc: 'Fair wages, safe working conditions and sustainable fabric sourcing.' },
];

export default function AboutPage() {
    return (
        <>
            {/* Page Hero */}
            <div className="page-hero">
                <div className="container-custom">
                    <div className="gold-tag" style={{ marginBottom: 12, justifyContent: 'center', display: 'flex' }}>Our Company</div>
                    <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#fff', fontWeight: 800, marginBottom: 16 }}>
                        About Bin Garments
                    </h1>
                    <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.05rem', fontFamily: 'Inter, sans-serif', maxWidth: 560, margin: '0 auto' }}>
                        Over a decade of crafting premium uniforms that empower professionals across industries.
                    </p>
                    {/* Breadcrumb */}
                    <div style={{ marginTop: 24, display: 'flex', gap: 8, justifyContent: 'center', alignItems: 'center', fontSize: '0.85rem', fontFamily: 'Inter, sans-serif' }}>
                        <Link href="/" style={{ color: 'var(--gold)', textDecoration: 'none' }}>Home</Link>
                        <span style={{ color: 'rgba(255,255,255,0.4)' }}>›</span>
                        <span style={{ color: 'rgba(255,255,255,0.7)' }}>About Us</span>
                    </div>
                </div>
            </div>

            {/* Our Story */}
            <section className="section-pad" style={{ background: '#fff' }}>
                <div className="container-custom">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 60, alignItems: 'center' }}>
                        <div>
                            <div className="gold-tag" style={{ marginBottom: 12 }}>Our Story</div>
                            <h2 className="section-heading" style={{ marginBottom: 16 }}>Built on Craftsmanship,<br />Driven by Quality</h2>
                            <div className="divider-gold" style={{ marginBottom: 24 }} />
                            <p style={{ color: 'var(--text-gray)', lineHeight: 1.9, marginBottom: 18, fontFamily: 'Inter, sans-serif' }}>
                                Bin Garments was founded in 2012 in Veloor, Thrissur with a simple vision: to provide durable, well-crafted uniforms that make people feel confident at work. What started as a small tailoring unit serving local schools has grown into an internationally recognised garment manufacturer.
                            </p>
                            <p style={{ color: 'var(--text-gray)', lineHeight: 1.9, marginBottom: 28, fontFamily: 'Inter, sans-serif' }}>
                                Today, we operate from a 10,000 sq ft state-of-the-art production facility, employ over 50 skilled professionals, and serve clients in hospitality, healthcare, corporate, education, and industrial sectors across India and the Gulf.
                            </p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                {['ISO-certified manufacturing process', 'In-house design and customisation studio', 'Minimum order of just 20 pieces', 'Export-ready packaging and logistics'].map((item) => (
                                    <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                        <FaCheckCircle color="var(--gold)" size={16} />
                                        <span style={{ color: 'var(--text-dark)', fontFamily: 'Inter, sans-serif', fontSize: '0.95rem' }}>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <img
                                src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=700&q=80&fit=crop"
                                alt="Bin Garments team at work"
                                style={{ width: '100%', objectFit: 'cover', height: 440, borderRadius: 4 }}
                                loading="lazy"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission / Vision */}
            <section className="section-pad" style={{ background: 'var(--warm-white)' }}>
                <div className="container-custom">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 28 }}>
                        {[
                            {
                                label: 'Our Mission',
                                icon: '🎯',
                                text: 'To deliver premium quality uniforms on time, every time — empowering individuals and organisations with garments that reflect their identity and professionalism.',
                                bg: 'var(--navy)',
                                color: '#fff',
                            },
                            {
                                label: 'Our Vision',
                                icon: '🌟',
                                text: 'To become the most trusted uniform brand in South Asia and the Gulf, known for exceptional craftsmanship, innovative design, and ethical manufacturing.',
                                bg: 'var(--gold)',
                                color: 'var(--navy)',
                            },
                            {
                                label: 'Our Promise',
                                icon: '🤝',
                                text: 'Every stitch, every seam, every piece of fabric is handled with care. We promise that your uniforms will look great and last long — or we will make it right.',
                                bg: 'var(--maroon)',
                                color: '#fff',
                            },
                        ].map((item) => (
                            <div key={item.label} style={{
                                background: item.bg,
                                color: item.color,
                                padding: '40px 32px',
                                borderRadius: 4,
                            }}>
                                <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>{item.icon}</div>
                                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.4rem', fontWeight: 700, marginBottom: 16 }}>{item.label}</h3>
                                <p style={{ lineHeight: 1.8, fontFamily: 'Inter, sans-serif', opacity: 0.85, fontSize: '0.95rem' }}>{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="section-pad" style={{ background: '#fff' }}>
                <div className="container-custom">
                    <div style={{ textAlign: 'center', marginBottom: 50 }}>
                        <div className="gold-tag" style={{ marginBottom: 12 }}>Our Core Values</div>
                        <h2 className="section-heading">What Drives Us Every Day</h2>
                        <div className="divider-gold" style={{ margin: '16px auto' }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 32 }}>
                        {values.map((v, i) => (
                            <div key={i} style={{ padding: '36px 28px', border: '1px solid var(--border)', borderRadius: 4, textAlign: 'center' }}>
                                <div style={{ width: 64, height: 64, background: 'var(--navy)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                                    <v.icon size={24} color="var(--gold)" />
                                </div>
                                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 12 }}>{v.title}</h3>
                                <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem', lineHeight: 1.7, fontFamily: 'Inter, sans-serif' }}>{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="section-pad" style={{ background: 'var(--warm-white)' }}>
                <div className="container-custom">
                    <div style={{ textAlign: 'center', marginBottom: 50 }}>
                        <div className="gold-tag" style={{ marginBottom: 12 }}>Our Journey</div>
                        <h2 className="section-heading">Milestones That Define Us</h2>
                        <div className="divider-gold" style={{ margin: '16px auto' }} />
                    </div>
                    <div style={{ position: 'relative', maxWidth: 700, margin: '0 auto' }}>
                        {/* Vertical line */}
                        <div style={{ position: 'absolute', left: 72, top: 0, bottom: 0, width: 2, background: 'var(--border)' }} />
                        {milestones.map((m, i) => (
                            <div key={i} style={{ display: 'flex', gap: 32, marginBottom: 40, position: 'relative' }}>
                                <div style={{
                                    width: 80,
                                    flexShrink: 0,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: 4,
                                }}>
                                    <div style={{
                                        background: 'var(--navy)',
                                        color: 'var(--gold)',
                                        padding: '6px 10px',
                                        borderRadius: 4,
                                        fontSize: '0.85rem',
                                        fontWeight: 700,
                                        fontFamily: 'Inter, sans-serif',
                                        position: 'relative',
                                        zIndex: 1,
                                    }}>{m.year}</div>
                                </div>
                                <div style={{ background: '#fff', padding: '20px 24px', borderRadius: 4, border: '1px solid var(--border)', flex: 1 }}>
                                    <h4 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 8 }}>{m.title}</h4>
                                    <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem', lineHeight: 1.7, fontFamily: 'Inter, sans-serif' }}>{m.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{ background: 'var(--navy)', padding: '70px 24px', textAlign: 'center' }}>
                <div className="gold-tag" style={{ marginBottom: 16, color: 'var(--gold)', display: 'flex', justifyContent: 'center' }}>Partner With Us</div>
                <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: '#fff', fontWeight: 800, marginBottom: 20 }}>
                    Let's Create Something Great Together
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.75)', fontFamily: 'Inter, sans-serif', maxWidth: 500, margin: '0 auto 32px', fontSize: '1rem' }}>
                    Whether you need 20 pieces or 20,000 — we're ready to take on your project with the same dedication.
                </p>
                <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link href="/quote" className="btn-primary">Get a Free Quote <FaArrowRight size={14} /></Link>
                    <Link href="/contact" className="btn-outline">Contact Us</Link>
                </div>
            </section>
        </>
    );
}
