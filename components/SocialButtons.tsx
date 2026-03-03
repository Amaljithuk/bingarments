'use client';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';

const socials = [
    { icon: FaFacebookF, label: 'Facebook', color: '#1877f2', href: '#' },
    { icon: FaInstagram, label: 'Instagram', color: '#e1306c', href: '#' },
    { icon: FaLinkedinIn, label: 'LinkedIn', color: '#0077b5', href: '#' },
    { icon: FaWhatsapp, label: 'WhatsApp', color: '#25d366', href: 'https://wa.me/919876543210' },
];

export default function SocialButtons() {
    return (
        <div style={{ display: 'flex', gap: 14 }}>
            {socials.map(({ icon: Icon, label, color, href }) => (
                <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    style={{
                        width: 48,
                        height: 48,
                        background: color,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textDecoration: 'none',
                        transition: 'transform 0.2s, opacity 0.2s',
                    }}
                    onMouseOver={(e) => { (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1.1)'; }}
                    onMouseOut={(e) => { (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1)'; }}
                >
                    <Icon size={20} color="#fff" />
                </a>
            ))}
        </div>
    );
}
