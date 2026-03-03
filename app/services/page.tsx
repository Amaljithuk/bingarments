import type { Metadata } from 'next';
import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';

export const metadata: Metadata = {
    title: 'Our Services – Uniform Manufacturing & Workwear',
    description: 'Bin Garments offers a complete range of uniform manufacturing services: corporate, hotel, medical, school, industrial, sports, custom embroidery and promotional wear.',
    keywords: ['uniform manufacturing services', 'corporate uniform supplier', 'hotel uniform manufacturer', 'medical scrubs supplier'],
};

const categories = [
    {
        id: 'corporate',
        title: 'Corporate & Office Uniforms',
        img: 'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?w=700&q=75&fit=crop',
        tag: 'Corporate',
        desc: 'Make your brand shine with impeccably tailored corporate uniforms. We design and manufacture shirts, trousers, blazers, suits, skirts and more — branded with your logo through embroidery or printing.',
        features: ['Custom logo embroidery', 'Premium breathable fabrics', 'Colour-matched to brand guide', 'Sizes from XS to 5XL', 'Minimum order: 30 pcs'],
    },
    {
        id: 'hotel',
        title: 'Hotel & Hospitality Wear',
        img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&q=75&fit=crop',
        tag: 'Hospitality',
        desc: 'Elevate the guest experience with elegant hospitality uniforms for front desk, housekeeping, F&B, concierge, spa staff and more. We work with leading hotel brands across India and the Gulf.',
        features: ['Stain-resistant fabrics available', 'Elegant, polished designs', 'Department-specific colours', 'Comfortable all-day wear', 'Rapid reorder service'],
    },
    {
        id: 'medical',
        title: 'Medical & Healthcare Uniforms',
        img: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=700&q=75&fit=crop',
        tag: 'Healthcare',
        desc: 'Hygienic, comfortable, and durable medical uniforms for doctors, nurses, lab technicians and pharmacy staff. Scrubs, lab coats, aprons and more — crafted from anti-bacterial fabrics.',
        features: ['Anti-microbial fabric options', 'Easy-wash, quick-dry', 'Multiple pocket placements', 'Hospital/clinic logo branding', 'Minimum order: 20 pcs'],
    },
    {
        id: 'school',
        title: 'School & Institution Uniforms',
        img: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=700&q=75&fit=crop',
        tag: 'Education',
        desc: 'Durable, affordable, and comfortable school uniforms built to survive the demands of an active school day. Available in any colour, with crest and logo embroidery or printing.',
        features: ['Durable polyester-cotton blend', 'School crest embroidery', 'Multiple styles (PT, formal, casual)', 'Bulk pricing for institutions', 'Annual bulk supply agreements'],
    },
    {
        id: 'industrial',
        title: 'Industrial & Safety Workwear',
        img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&q=75&fit=crop',
        tag: 'Industrial',
        desc: 'Protect your workforce with high-quality industrial uniforms and PPE clothing. Coveralls, high-visibility vests, flame-retardant suits, safety boots — all compliant with international safety standards.',
        features: ['Hi-vis reflective materials', 'Flame-retardant options', 'Oil and chemical resistance', 'ISO safety compliant', 'Bulk pricing available'],
    },
    {
        id: 'sports',
        title: 'Sports & Team Jerseys',
        img: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=700&q=75&fit=crop',
        tag: 'Sports',
        desc: 'Custom-designed sports kits for football, cricket, basketball, volleyball, and corporate sports events. Sublimation printing for all-over full-colour designs, plus embroidery for logos and numbers.',
        features: ['Full-sublimation printing', 'Lightweight moisture-wicking', 'Player names & numbers', 'Club/team crest branding', 'Min. 11 pieces per set'],
    },
    {
        id: 'embroidery',
        title: 'Custom Embroidery & Printing',
        img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=75&fit=crop',
        tag: 'Custom',
        desc: 'Professional logo embroidery and fabric printing on any garment. We work with your brand assets to deliver sharp, consistent results across all items. Screen printing, DTG, heat transfer, and more.',
        features: ['Logo digitising service', 'Multi-colour embroidery', 'Screen & digital printing', 'Works on any garment', 'Sample approval before bulk'],
    },
    {
        id: 'promotional',
        title: 'Promotional Merchandise',
        img: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=700&q=75&fit=crop',
        tag: 'Promo',
        desc: 'Branded T-shirts, caps, tote bags, jackets, and corporate giveaways that represent your brand at events, launches, and promotions. Great for trade fairs, marathons, and corporate gifting.',
        features: ['Event-ready bulk production', 'Eco-friendly options', 'Custom packaging available', 'Consistent colour matching', 'Quick turnaround available'],
    },
];

export default function ServicesPage() {
    return (
        <>
            {/* Page Hero */}
            <div className="page-hero">
                <div className="container-custom">
                    <div className="gold-tag" style={{ marginBottom: 12, justifyContent: 'center', display: 'flex' }}>What We Offer</div>
                    <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#fff', fontWeight: 800, marginBottom: 16 }}>
                        Our Services
                    </h1>
                    <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.05rem', fontFamily: 'Inter, sans-serif', maxWidth: 560, margin: '0 auto' }}>
                        End-to-end uniform manufacturing for every industry — from design consultation to your doorstep.
                    </p>
                    <div style={{ marginTop: 24, display: 'flex', gap: 8, justifyContent: 'center', alignItems: 'center', fontSize: '0.85rem', fontFamily: 'Inter, sans-serif' }}>
                        <Link href="/" style={{ color: 'var(--gold)', textDecoration: 'none' }}>Home</Link>
                        <span style={{ color: 'rgba(255,255,255,0.4)' }}>›</span>
                        <span style={{ color: 'rgba(255,255,255,0.7)' }}>Services</span>
                    </div>
                </div>
            </div>

            {/* Services Grid */}
            <section className="section-pad" style={{ background: 'var(--warm-white)' }}>
                <div className="container-custom">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 80 }}>
                        {categories.map((cat, idx) => (
                            <div key={cat.id} style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                                gap: 48,
                                alignItems: 'center',
                            }}>
                                {/* Image on alternating sides */}
                                {idx % 2 === 0 ? (
                                    <>
                                        <div>
                                            <img src={cat.img} alt={cat.title} style={{ width: '100%', height: 380, objectFit: 'cover', borderRadius: 4 }} loading="lazy" />
                                        </div>
                                        <div>
                                            <div style={{
                                                display: 'inline-block',
                                                background: 'var(--gold)',
                                                color: 'var(--navy)',
                                                fontSize: '0.7rem',
                                                fontWeight: 700,
                                                letterSpacing: '0.15em',
                                                textTransform: 'uppercase',
                                                padding: '4px 12px',
                                                borderRadius: 2,
                                                marginBottom: 16,
                                                fontFamily: 'Inter, sans-serif',
                                            }}>{cat.tag}</div>
                                            <h2 className="section-heading" style={{ marginBottom: 16 }}>{cat.title}</h2>
                                            <div className="divider-gold" style={{ marginBottom: 20 }} />
                                            <p style={{ color: 'var(--text-gray)', lineHeight: 1.9, fontFamily: 'Inter, sans-serif', marginBottom: 24 }}>{cat.desc}</p>
                                            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32 }}>
                                                {cat.features.map((f) => (
                                                    <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', color: 'var(--text-dark)' }}>
                                                        <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--gold)', flexShrink: 0 }} />
                                                        {f}
                                                    </li>
                                                ))}
                                            </ul>
                                            <Link href="/quote" className="btn-primary">Get a Quote <FaArrowRight size={14} /></Link>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div>
                                            <div style={{
                                                display: 'inline-block',
                                                background: 'var(--gold)',
                                                color: 'var(--navy)',
                                                fontSize: '0.7rem',
                                                fontWeight: 700,
                                                letterSpacing: '0.15em',
                                                textTransform: 'uppercase',
                                                padding: '4px 12px',
                                                borderRadius: 2,
                                                marginBottom: 16,
                                                fontFamily: 'Inter, sans-serif',
                                            }}>{cat.tag}</div>
                                            <h2 className="section-heading" style={{ marginBottom: 16 }}>{cat.title}</h2>
                                            <div className="divider-gold" style={{ marginBottom: 20 }} />
                                            <p style={{ color: 'var(--text-gray)', lineHeight: 1.9, fontFamily: 'Inter, sans-serif', marginBottom: 24 }}>{cat.desc}</p>
                                            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32 }}>
                                                {cat.features.map((f) => (
                                                    <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', color: 'var(--text-dark)' }}>
                                                        <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--gold)', flexShrink: 0 }} />
                                                        {f}
                                                    </li>
                                                ))}
                                            </ul>
                                            <Link href="/quote" className="btn-primary">Get a Quote <FaArrowRight size={14} /></Link>
                                        </div>
                                        <div>
                                            <img src={cat.img} alt={cat.title} style={{ width: '100%', height: 380, objectFit: 'cover', borderRadius: 4 }} loading="lazy" />
                                        </div>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section style={{ background: 'var(--navy)', padding: '70px 24px', textAlign: 'center' }}>
                <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: '#fff', fontWeight: 800, marginBottom: 16 }}>
                    Need Something Custom?
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.75)', fontFamily: 'Inter, sans-serif', maxWidth: 500, margin: '0 auto 32px', fontSize: '1rem' }}>
                    We build bespoke uniform solutions for any requirement. Share your brief with us and we'll handle the rest.
                </p>
                <Link href="/quote" className="btn-primary">Request a Custom Quote <FaArrowRight size={14} /></Link>
            </section>
        </>
    );
}
