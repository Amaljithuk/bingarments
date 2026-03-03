import type { Metadata } from 'next';
import Link from 'next/link';
import { FaArrowRight, FaCalendarAlt, FaUser, FaTag } from 'react-icons/fa';

export const metadata: Metadata = {
    title: 'Blog – Uniform Tips, Industry Insights & More',
    description: 'Read expert articles from Bin Garments on uniform selection, fabric care, industry trends, and branding tips for businesses across hospitality, corporate, healthcare, and education.',
    keywords: ['uniform blog', 'workwear tips', 'corporate uniform guide', 'hotel uniform trends'],
};

const posts = [
    {
        slug: 'choosing-right-fabric-corporate-uniforms',
        img: 'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?w=700&q=75&fit=crop',
        cat: 'Corporate',
        title: 'How to Choose the Right Fabric for Corporate Uniforms',
        excerpt: 'Not all fabrics are created equal. From breathable cotton blends to durable polyester, we break down the best fabric choices for office and corporate wear that balances comfort with professionalism.',
        date: 'February 18, 2026',
        author: 'Bin Garments Team',
    },
    {
        slug: 'hotel-uniform-trends-2026',
        img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&q=75&fit=crop',
        cat: 'Hospitality',
        title: 'Hotel Uniform Trends to Watch in 2026',
        excerpt: 'Hospitality brands are rethinking staff uniforms — minimalist designs, sustainable fabrics, and tech-integrated features are shaping the future. Here\'s what top hotels are doing differently this year.',
        date: 'February 5, 2026',
        author: 'Sanoj K.',
    },
    {
        slug: 'school-uniform-bulk-ordering-guide',
        img: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=700&q=75&fit=crop',
        cat: 'Education',
        title: 'A Complete Guide to Bulk Ordering School Uniforms',
        excerpt: 'Ordering school uniforms in bulk can be daunting. From size charts and approvals to delivery timelines and quality checks — here\'s everything your institution needs to know.',
        date: 'January 22, 2026',
        author: 'Bin Garments Team',
    },
    {
        slug: 'industrial-workwear-safety-standards',
        img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&q=75&fit=crop',
        cat: 'Industrial',
        title: 'Industrial Workwear: Understanding Safety Standards',
        excerpt: 'EN ISO, ANSI, and IS standards — navigating safety compliance for workwear can be complex. We simplify it for procurement managers and safety officers in manufacturing and construction.',
        date: 'January 10, 2026',
        author: 'Safety Desk',
    },
    {
        slug: 'logo-embroidery-vs-screen-printing',
        img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=75&fit=crop',
        cat: 'Branding',
        title: 'Logo Embroidery vs Screen Printing: Which is Right for You?',
        excerpt: 'Two of the most popular ways to brand garments — but which suits your budget, garment type, and quantity? We compare embroidery and screen printing across all the key factors.',
        date: 'December 15, 2025',
        author: 'Design Studio',
    },
    {
        slug: 'care-tips-extend-uniform-life',
        img: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=700&q=75&fit=crop',
        cat: 'Tips',
        title: '7 Care Tips to Extend the Life of Your Uniforms',
        excerpt: 'A good uniform is an investment. Follow these expert washing, ironing and storage tips to keep your team\'s uniforms looking sharp and lasting longer — saving your business money long-term.',
        date: 'December 2, 2025',
        author: 'Bin Garments Team',
    },
];

export default function BlogPage() {
    return (
        <>
            {/* Page Hero */}
            <div className="page-hero">
                <div className="container-custom">
                    <div className="gold-tag" style={{ marginBottom: 12, justifyContent: 'center', display: 'flex' }}>Knowledge Hub</div>
                    <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#fff', fontWeight: 800, marginBottom: 16 }}>
                        Blog & Insights
                    </h1>
                    <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.05rem', fontFamily: 'Inter, sans-serif', maxWidth: 560, margin: '0 auto' }}>
                        Expert tips, industry trends and guides from the Bin Garments team.
                    </p>
                    <div style={{ marginTop: 24, display: 'flex', gap: 8, justifyContent: 'center', alignItems: 'center', fontSize: '0.85rem', fontFamily: 'Inter, sans-serif' }}>
                        <Link href="/" style={{ color: 'var(--gold)', textDecoration: 'none' }}>Home</Link>
                        <span style={{ color: 'rgba(255,255,255,0.4)' }}>›</span>
                        <span style={{ color: 'rgba(255,255,255,0.7)' }}>Blog</span>
                    </div>
                </div>
            </div>

            {/* Blog Grid */}
            <section className="section-pad">
                <div className="container-custom">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))', gap: 32 }}>
                        {posts.map((post) => (
                            <article key={post.slug} className="blog-card">
                                <div style={{ height: 230, overflow: 'hidden', position: 'relative' }}>
                                    <img
                                        src={post.img}
                                        alt={post.title}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease', display: 'block' }}
                                        loading="lazy"
                                    />
                                    <div style={{
                                        position: 'absolute',
                                        top: 16,
                                        left: 16,
                                        background: 'var(--gold)',
                                        color: 'var(--navy)',
                                        fontSize: '0.7rem',
                                        fontWeight: 700,
                                        letterSpacing: '0.12em',
                                        textTransform: 'uppercase',
                                        padding: '4px 12px',
                                        borderRadius: 12,
                                        fontFamily: 'Inter, sans-serif',
                                    }}>
                                        {post.cat}
                                    </div>
                                </div>
                                <div style={{ padding: '24px 24px 28px', display: 'flex', flexDirection: 'column', gap: 14, flexGrow: 1 }}>
                                    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-gray)', fontSize: '0.8rem', fontFamily: 'Inter, sans-serif' }}>
                                            <FaCalendarAlt size={12} color="var(--gold)" /> {post.date}
                                        </span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-gray)', fontSize: '0.8rem', fontFamily: 'Inter, sans-serif' }}>
                                            <FaUser size={12} color="var(--gold)" /> {post.author}
                                        </span>
                                    </div>
                                    <h2 style={{
                                        fontFamily: 'Playfair Display, serif',
                                        fontSize: '1.15rem',
                                        fontWeight: 700,
                                        color: 'var(--navy)',
                                        lineHeight: 1.4,
                                        flexGrow: 1,
                                    }}>
                                        {post.title}
                                    </h2>
                                    <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem', lineHeight: 1.7, fontFamily: 'Inter, sans-serif' }}>
                                        {post.excerpt.slice(0, 130)}...
                                    </p>
                                    <div style={{ marginTop: 'auto', paddingTop: 8, borderTop: '1px solid var(--border)' }}>
                                        <span style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: 8,
                                            color: 'var(--navy)',
                                            fontWeight: 700,
                                            fontSize: '0.85rem',
                                            fontFamily: 'Inter, sans-serif',
                                            cursor: 'pointer',
                                            transition: 'color 0.2s',
                                        }}>
                                            Read Article <FaArrowRight size={12} />
                                        </span>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
