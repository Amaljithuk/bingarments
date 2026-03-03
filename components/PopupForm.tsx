'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';
import { HiOutlinePhone, HiOutlineMail, HiOutlineUser, HiOutlineChat } from 'react-icons/hi';

export default function PopupForm() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const dismissed = localStorage.getItem('popup_dismissed');
        if (!dismissed) {
            const timer = setTimeout(() => setVisible(true), 5000);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleClose = () => {
        setVisible(false);
        localStorage.setItem('popup_dismissed', 'true');
    };

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className="popup-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={handleClose}
                >
                    <motion.div
                        className="popup-modal"
                        initial={{ scale: 0.85, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.85, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div style={{
                            background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)',
                            padding: '32px 32px 28px',
                            position: 'relative',
                        }}>
                            <button
                                onClick={handleClose}
                                style={{
                                    position: 'absolute',
                                    top: 16,
                                    right: 16,
                                    background: 'rgba(255,255,255,0.1)',
                                    border: 'none',
                                    color: '#fff',
                                    width: 32,
                                    height: 32,
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    transition: 'background 0.2s',
                                }}
                                aria-label="Close popup"
                            >
                                <FaTimes size={14} />
                            </button>
                            <div className="gold-tag" style={{ marginBottom: 8 }}>Free Consultation</div>
                            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.6rem', color: '#fff', fontWeight: 700, lineHeight: 1.2 }}>
                                Get a Free Quote Today!
                            </h2>
                            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', marginTop: 8, fontFamily: 'Inter, sans-serif' }}>
                                Tell us about your uniform requirements and we'll get back to you within 24 hours.
                            </p>
                        </div>

                        {/* Form */}
                        <div style={{ padding: '28px 32px 32px' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                <div>
                                    <label className="form-label">
                                        <HiOutlineUser style={{ display: 'inline', marginRight: 6 }} />
                                        Your Name *
                                    </label>
                                    <input className="form-input" type="text" placeholder="e.g. Ahmed Al Rashid" />
                                </div>
                                <div>
                                    <label className="form-label">
                                        <HiOutlinePhone style={{ display: 'inline', marginRight: 6 }} />
                                        Phone / WhatsApp *
                                    </label>
                                    <input className="form-input" type="tel" placeholder="+91 98765 43210" />
                                </div>
                                <div>
                                    <label className="form-label">
                                        <HiOutlineMail style={{ display: 'inline', marginRight: 6 }} />
                                        Email Address
                                    </label>
                                    <input className="form-input" type="email" placeholder="you@company.com" />
                                </div>
                                <div>
                                    <label className="form-label">
                                        <HiOutlineChat style={{ display: 'inline', marginRight: 6 }} />
                                        Your Requirement
                                    </label>
                                    <textarea className="form-input" rows={3} placeholder="Describe the uniforms you need (type, quantity, etc.)" style={{ resize: 'none' }} />
                                </div>

                                {/* Captcha placeholder */}
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 10,
                                    padding: '12px 16px',
                                    border: '1.5px solid var(--border)',
                                    borderRadius: 4,
                                    background: '#fafafa',
                                }}>
                                    <input type="checkbox" id="popup-captcha" style={{ width: 18, height: 18, accentColor: 'var(--gold)', cursor: 'pointer' }} />
                                    <label htmlFor="popup-captcha" style={{ fontSize: '0.9rem', color: 'var(--text-gray)', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>
                                        I'm not a robot
                                    </label>
                                    <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                                        <div style={{ fontSize: '0.65rem', color: '#999', fontFamily: 'Inter, sans-serif' }}>reCAPTCHA</div>
                                        <div style={{ fontSize: '0.55rem', color: '#bbb', fontFamily: 'Inter, sans-serif' }}>Privacy - Terms</div>
                                    </div>
                                </div>

                                <button className="btn-primary" style={{ justifyContent: 'center', width: '100%' }}>
                                    Send My Enquiry
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
