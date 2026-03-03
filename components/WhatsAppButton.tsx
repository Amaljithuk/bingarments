'use client';
import { FaWhatsapp } from 'react-icons/fa';

export default function WhatsAppButton() {
    return (
        <a
            href="https://wa.me/919876543210?text=Hello%20Bin%20Garments!%20I%20would%20like%20to%20inquire%20about%20your%20uniform%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn"
            aria-label="Chat on WhatsApp"
        >
            <FaWhatsapp size={30} color="#fff" />
        </a>
    );
}
