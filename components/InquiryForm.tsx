'use client';
import { HiOutlineUser, HiOutlinePhone, HiOutlineMail, HiOutlineOfficeBuilding, HiOutlineChat } from 'react-icons/hi';
import { FaArrowRight } from 'react-icons/fa';

const serviceTypes = [
    'Corporate Uniforms',
    'Hotel & Hospitality Wear',
    'Medical / Scrubs Uniforms',
    'School Uniforms',
    'Industrial / Safety Workwear',
    'Sports & Team Jerseys',
    'Custom Embroidery & Printing',
    'Promotional Merchandise',
    'Other',
];

export default function InquiryForm({ showTitle = true }: { showTitle?: boolean }) {
    return (
        <div>
            {showTitle && (
                <div style={{ marginBottom: 32 }}>
                    <div className="gold-tag" style={{ marginBottom: 12 }}>Reach Out To Us</div>
                    <h2 className="section-heading" style={{ marginBottom: 12 }}>Send Us a Message</h2>
                    <div className="divider-gold" style={{ marginBottom: 16 }} />
                    <p className="section-subheading">
                        Fill out the form and our team will get back to you within 24 hours with a custom quote.
                    </p>
                </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {/* Row 1 */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <div>
                        <label className="form-label">
                            <HiOutlineUser style={{ display: 'inline', marginRight: 6 }} />Full Name *
                        </label>
                        <input className="form-input" type="text" placeholder="Your full name" />
                    </div>
                    <div>
                        <label className="form-label">
                            <HiOutlineOfficeBuilding style={{ display: 'inline', marginRight: 6 }} />Company Name
                        </label>
                        <input className="form-input" type="text" placeholder="Your company/organization" />
                    </div>
                </div>

                {/* Row 2 */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <div>
                        <label className="form-label">
                            <HiOutlinePhone style={{ display: 'inline', marginRight: 6 }} />Phone / WhatsApp *
                        </label>
                        <input className="form-input" type="tel" placeholder="+91 98765 43210" />
                    </div>
                    <div>
                        <label className="form-label">
                            <HiOutlineMail style={{ display: 'inline', marginRight: 6 }} />Email Address
                        </label>
                        <input className="form-input" type="email" placeholder="you@company.com" />
                    </div>
                </div>

                {/* Service Type */}
                <div>
                    <label className="form-label">Service Required *</label>
                    <select className="form-input" defaultValue="">
                        <option value="" disabled>Select a service type...</option>
                        {serviceTypes.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>

                {/* Message */}
                <div>
                    <label className="form-label">
                        <HiOutlineChat style={{ display: 'inline', marginRight: 6 }} />Your Message / Requirements
                    </label>
                    <textarea
                        className="form-input"
                        rows={5}
                        placeholder="Please describe the type of uniform, quantity required, any specific requirements, preferred timeline, etc."
                        style={{ resize: 'vertical' }}
                    />
                </div>

                {/* Captcha */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '14px 18px',
                    border: '1.5px solid var(--border)',
                    borderRadius: 4,
                    background: '#fafafa',
                }}>
                    <input type="checkbox" id="captcha-main" style={{ width: 20, height: 20, accentColor: 'var(--gold)', cursor: 'pointer' }} />
                    <label htmlFor="captcha-main" style={{ fontSize: '0.95rem', color: 'var(--text-gray)', cursor: 'pointer', fontFamily: 'Inter, sans-serif', flexGrow: 1 }}>
                        I'm not a robot
                    </label>
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.7rem', color: '#999', fontFamily: 'Inter, sans-serif' }}>reCAPTCHA</div>
                        <div style={{ fontSize: '0.6rem', color: '#bbb', fontFamily: 'Inter, sans-serif' }}>Privacy · Terms</div>
                    </div>
                </div>

                <button className="btn-primary" style={{ justifyContent: 'center', width: '100%', fontSize: '1rem', padding: '16px 32px' }}>
                    Send Enquiry <FaArrowRight size={14} />
                </button>
            </div>
        </div>
    );
}
