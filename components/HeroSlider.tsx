'use client';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const slides = [
    {
        id: 1,
        image: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=1600&q=80&fit=crop',
        tag: 'Premium Quality Uniforms',
        headline: 'Dress Your Team\nFor Success',
        sub: 'Bin Garments crafts world-class corporate uniforms, hotel wear, and workwear with precision stitching and premium fabrics.',
        cta1: { label: 'Explore Services', href: '/services' },
        cta2: { label: 'Get a Free Quote', href: '/quote' },
    },
    {
        id: 2,
        image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1600&q=80&fit=crop',
        tag: 'Corporate & Institutional',
        headline: 'Uniforms That\nReflect Your Brand',
        sub: 'From hotel hospitality wear to corporate shirts and industrial safety clothing — we deliver consistency, comfort and quality.',
        cta1: { label: 'View Our Work', href: '/gallery' },
        cta2: { label: 'Contact Us', href: '/contact' },
    },
    {
        id: 3,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80&fit=crop',
        tag: 'Custom Embroidery & Printing',
        headline: 'Every Stitch\nTells Your Story',
        sub: 'Custom embroidered logos, screen printing, and personalised branding on any garment — minimum order from 20 pieces.',
        cta1: { label: 'Our Products', href: '/services' },
        cta2: { label: 'About Us', href: '/about' },
    },
];

export default function HeroSlider() {
    const [current, setCurrent] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    const next = useCallback(() => {
        if (!isAnimating) {
            setIsAnimating(true);
            setCurrent((prev) => (prev + 1) % slides.length);
            setTimeout(() => setIsAnimating(false), 800);
        }
    }, [isAnimating]);

    const prev = () => {
        if (!isAnimating) {
            setIsAnimating(true);
            setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
            setTimeout(() => setIsAnimating(false), 800);
        }
    };

    useEffect(() => {
        const interval = setInterval(next, 6000);
        return () => clearInterval(interval);
    }, [next]);

    const slide = slides[current];

    return (
        <section className="hero-section">
            {/* Background Images */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={slide.id}
                    className="hero-slide"
                    style={{ backgroundImage: `url(${slide.image})` }}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                />
            </AnimatePresence>

            {/* Overlay */}
            <div className="hero-overlay" />

            {/* Content */}
            <div
                className="container-custom"
                style={{
                    position: 'relative',
                    zIndex: 10,
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    paddingTop: 80,
                }}
            >
                <AnimatePresence mode="wait">
                    <motion.div
                        key={`content-${slide.id}`}
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                        style={{ maxWidth: 700 }}
                    >
                        <div className="gold-tag" style={{ marginBottom: 16, color: 'var(--gold)' }}>
                            {slide.tag}
                        </div>
                        <h1 style={{
                            fontFamily: 'Playfair Display, serif',
                            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                            fontWeight: 800,
                            color: '#fff',
                            lineHeight: 1.1,
                            marginBottom: 24,
                            whiteSpace: 'pre-line',
                        }}>
                            {slide.headline}
                        </h1>
                        <p style={{
                            fontSize: 'clamp(1rem, 2vw, 1.15rem)',
                            color: 'rgba(255,255,255,0.85)',
                            lineHeight: 1.7,
                            marginBottom: 36,
                            maxWidth: 560,
                            fontFamily: 'Inter, sans-serif',
                        }}>
                            {slide.sub}
                        </p>
                        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                            <Link href={slide.cta1.href} className="btn-primary">
                                {slide.cta1.label} <FaArrowRight size={14} />
                            </Link>
                            <Link href={slide.cta2.href} className="btn-outline">
                                {slide.cta2.label}
                            </Link>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Navigation Arrows */}
            <button
                onClick={prev}
                style={{
                    position: 'absolute',
                    left: 24,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    color: '#fff',
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    zIndex: 20,
                    backdropFilter: 'blur(6px)',
                    transition: 'all 0.3s ease',
                }}
                aria-label="Previous slide"
            >
                <FaChevronLeft size={18} />
            </button>
            <button
                onClick={next}
                style={{
                    position: 'absolute',
                    right: 24,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    color: '#fff',
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    zIndex: 20,
                    backdropFilter: 'blur(6px)',
                    transition: 'all 0.3s ease',
                }}
                aria-label="Next slide"
            >
                <FaChevronRight size={18} />
            </button>

            {/* Dots */}
            <div style={{
                position: 'absolute',
                bottom: 40,
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                gap: 10,
                zIndex: 20,
            }}>
                {slides.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => !isAnimating && setCurrent(i)}
                        style={{
                            width: i === current ? 32 : 10,
                            height: 10,
                            borderRadius: 5,
                            background: i === current ? 'var(--gold)' : 'rgba(255,255,255,0.4)',
                            border: 'none',
                            cursor: 'pointer',
                            transition: 'all 0.4s ease',
                            padding: 0,
                        }}
                        aria-label={`Go to slide ${i + 1}`}
                    />
                ))}
            </div>
        </section>
    );
}
