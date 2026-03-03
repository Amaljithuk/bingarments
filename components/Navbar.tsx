'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaWhatsapp, FaPhone, FaBars, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/services', label: 'Services' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();
    const isHome = pathname === '/';

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (menuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }, [menuOpen]);

    const shouldBeSolid = scrolled || !isHome;

    return (
        <>
            <nav className={`navbar ${shouldBeSolid ? 'navbar-solid' : 'navbar-transparent'}`}>
                <div className="container-custom">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 0' }}>
                        {/* Logo */}
                        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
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
                                <div style={{
                                    fontFamily: 'Playfair Display, serif',
                                    fontWeight: 700,
                                    fontSize: '1.2rem',
                                    color: '#fff',
                                    lineHeight: 1.1,
                                }}>Bin Garments</div>
                                <div style={{
                                    fontSize: '0.65rem',
                                    letterSpacing: '0.2em',
                                    textTransform: 'uppercase',
                                    color: 'var(--gold)',
                                    fontFamily: 'Inter, sans-serif',
                                }}>Premium Uniforms</div>
                            </div>
                        </Link>

                        {/* Desktop Nav */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }} className="hidden lg:flex">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`nav-link ${pathname === link.href ? 'active' : ''}`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        {/* CTA + Mobile Toggle */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                            <a
                                href="tel:+919876543210"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 8,
                                    color: '#fff',
                                    textDecoration: 'none',
                                    fontSize: '0.85rem',
                                    fontWeight: 600,
                                    fontFamily: 'Inter, sans-serif',
                                }}
                                className="hidden md:flex"
                            >
                                <FaPhone size={14} color="var(--gold)" />
                                +91 98765 43210
                            </a>
                            <Link href="/quote" className="btn-primary hidden md:inline-flex" style={{ padding: '10px 20px', fontSize: '0.78rem' }}>
                                Get a Quote
                            </Link>
                            <button
                                onClick={() => setMenuOpen(true)}
                                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#fff', display: 'flex' }}
                                className="lg:hidden"
                                aria-label="Open menu"
                            >
                                <FaBars size={24} />
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        className="mobile-menu"
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'tween', duration: 0.35 }}
                    >
                        <button
                            onClick={() => setMenuOpen(false)}
                            style={{ position: 'absolute', top: 24, right: 24, background: 'none', border: 'none', cursor: 'pointer', color: '#fff' }}
                            aria-label="Close menu"
                        >
                            <FaTimes size={28} />
                        </button>

                        <div style={{ textAlign: 'center', marginBottom: 40 }}>
                            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.8rem', color: '#fff', fontWeight: 700 }}>Bin Garments</div>
                            <div style={{ color: 'var(--gold)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Premium Uniforms</div>
                        </div>

                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="mobile-nav-link"
                                onClick={() => setMenuOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}

                        <div style={{ marginTop: 40, display: 'flex', gap: 16 }}>
                            <Link href="/quote" className="btn-primary" onClick={() => setMenuOpen(false)}>
                                Get a Quote
                            </Link>
                            <a
                                href="https://wa.me/919876543210"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 8,
                                    background: '#25d366',
                                    color: '#fff',
                                    padding: '14px 20px',
                                    borderRadius: 2,
                                    textDecoration: 'none',
                                    fontWeight: 700,
                                    fontSize: '0.9rem',
                                    fontFamily: 'Inter, sans-serif',
                                }}
                            >
                                <FaWhatsapp size={18} /> WhatsApp
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
