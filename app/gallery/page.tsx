'use client';
import { useState } from 'react';
import Link from 'next/link';
import { FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const categories = ['All', 'Corporate', 'Hotel', 'Medical', 'School', 'Industrial', 'Sports'];

const images = [
    { src: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=700&q=75&fit=crop', cat: 'Corporate', label: 'Corporate Uniforms' },
    { src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&q=75&fit=crop', cat: 'Hotel', label: 'Hotel Staff Wear' },
    { src: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=700&q=75&fit=crop', cat: 'Medical', label: 'Medical Scrubs' },
    { src: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=700&q=75&fit=crop', cat: 'School', label: 'School Uniforms' },
    { src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&q=75&fit=crop', cat: 'Industrial', label: 'Safety Workwear' },
    { src: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=700&q=75&fit=crop', cat: 'Sports', label: 'Sports Jerseys' },
    { src: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=700&q=75&fit=crop', cat: 'Corporate', label: 'Office Team Wear' },
    { src: 'https://images.unsplash.com/photo-1583500557309-ae5a1e65f63f?w=700&q=75&fit=crop', cat: 'Hotel', label: 'Housekeeping Uniforms' },
    { src: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=700&q=75&fit=crop', cat: 'Corporate', label: 'Business Shirts' },
    { src: 'https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?w=700&q=75&fit=crop', cat: 'Medical', label: 'Lab Coats' },
    { src: 'https://images.unsplash.com/photo-1599305446868-59e861c95d5d?w=700&q=75&fit=crop', cat: 'Sports', label: 'Team Kits' },
    { src: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=700&q=75&fit=crop', cat: 'Corporate', label: 'Branded Merchandise' },
    { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=75&fit=crop', cat: 'Industrial', label: 'Factory Uniforms' },
    { src: 'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?w=700&q=75&fit=crop', cat: 'Corporate', label: 'Formal Shirts' },
    { src: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=700&q=75&fit=crop', cat: 'Hotel', label: 'F&B Staff Wear' },
    { src: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=700&q=75&fit=crop', cat: 'Corporate', label: 'Management Blazers' },
    { src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=700&q=75&fit=crop', cat: 'Corporate', label: 'Tech Team Wear' },
    { src: 'https://images.unsplash.com/photo-1491975474562-1f4e30bc9468?w=700&q=75&fit=crop', cat: 'School', label: 'PT Uniforms' },
];

export default function GalleryPage() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [lightbox, setLightbox] = useState<number | null>(null);

    const filtered = activeCategory === 'All' ? images : images.filter((img) => img.cat === activeCategory);

    return (
        <>
            {/* Page Hero */}
            <div className="page-hero">
                <div className="container-custom">
                    <div className="gold-tag" style={{ marginBottom: 12, justifyContent: 'center', display: 'flex' }}>Our Portfolio</div>
                    <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#fff', fontWeight: 800, marginBottom: 16 }}>
                        Gallery
                    </h1>
                    <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.05rem', fontFamily: 'Inter, sans-serif', maxWidth: 560, margin: '0 auto' }}>
                        A showcase of our finest work — browse uniforms we've crafted for clients across industries.
                    </p>
                    <div style={{ marginTop: 24, display: 'flex', gap: 8, justifyContent: 'center', alignItems: 'center', fontSize: '0.85rem', fontFamily: 'Inter, sans-serif' }}>
                        <Link href="/" style={{ color: 'var(--gold)', textDecoration: 'none' }}>Home</Link>
                        <span style={{ color: 'rgba(255,255,255,0.4)' }}>›</span>
                        <span style={{ color: 'rgba(255,255,255,0.7)' }}>Gallery</span>
                    </div>
                </div>
            </div>

            {/* Gallery */}
            <section className="section-pad">
                <div className="container-custom">
                    {/* Category Filter */}
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 44 }}>
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                style={{
                                    padding: '8px 22px',
                                    border: '1.5px solid',
                                    borderColor: activeCategory === cat ? 'var(--gold)' : 'var(--border)',
                                    borderRadius: 24,
                                    background: activeCategory === cat ? 'var(--gold)' : 'transparent',
                                    color: activeCategory === cat ? 'var(--navy)' : 'var(--text-gray)',
                                    fontWeight: activeCategory === cat ? 700 : 500,
                                    fontFamily: 'Inter, sans-serif',
                                    fontSize: '0.85rem',
                                    cursor: 'pointer',
                                    transition: 'all 0.25s ease',
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Grid */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                        gap: 16,
                    }}>
                        {filtered.map((img, i) => (
                            <div
                                key={i}
                                onClick={() => setLightbox(i)}
                                className="gallery-item"
                                style={{ height: 260, borderRadius: 4, cursor: 'pointer' }}
                            >
                                <img className="gallery-img" src={img.src} alt={img.label} loading="lazy" />
                                <div className="gallery-overlay">
                                    <div style={{ textAlign: 'center' }}>
                                        <div style={{
                                            color: '#fff',
                                            fontFamily: 'Playfair Display, serif',
                                            fontSize: '1.1rem',
                                            fontWeight: 600,
                                            marginBottom: 6,
                                        }}>{img.label}</div>
                                        <div style={{
                                            background: 'var(--gold)',
                                            color: 'var(--navy)',
                                            fontSize: '0.7rem',
                                            fontWeight: 700,
                                            letterSpacing: '0.1em',
                                            textTransform: 'uppercase',
                                            padding: '3px 12px',
                                            borderRadius: 12,
                                            fontFamily: 'Inter, sans-serif',
                                            display: 'inline-block',
                                        }}>{img.cat}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lightbox */}
            {lightbox !== null && (
                <div
                    className="lightbox"
                    onClick={() => setLightbox(null)}
                >
                    <button
                        onClick={() => setLightbox(null)}
                        style={{ position: 'absolute', top: 20, right: 20, background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', width: 44, height: 44, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 10 }}
                        aria-label="Close lightbox"
                    >
                        <FaTimes size={18} />
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + filtered.length) % filtered.length); }}
                        style={{ position: 'absolute', left: 20, top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', width: 44, height: 44, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                        aria-label="Previous image"
                    >
                        <FaChevronLeft size={18} />
                    </button>
                    <img
                        src={filtered[lightbox].src.replace('w=700', 'w=1200')}
                        alt={filtered[lightbox].label}
                        style={{ maxWidth: '90vw', maxHeight: '85vh', objectFit: 'contain', borderRadius: 4 }}
                        onClick={(e) => e.stopPropagation()}
                    />
                    <div style={{ position: 'absolute', bottom: 20, left: 0, right: 0, textAlign: 'center', color: '#fff', fontFamily: 'Inter, sans-serif', fontSize: '0.9rem' }}>
                        {filtered[lightbox].label} — {lightbox + 1} / {filtered.length}
                    </div>
                    <button
                        onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % filtered.length); }}
                        style={{ position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', width: 44, height: 44, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                        aria-label="Next image"
                    >
                        <FaChevronRight size={18} />
                    </button>
                </div>
            )}
        </>
    );
}
