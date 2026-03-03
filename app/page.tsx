import type { Metadata } from 'next';
import Link from 'next/link';
import HeroSlider from '@/components/HeroSlider';
import {
  FaShirtsinbulk, FaHotel, FaMedkit, FaGraduationCap, FaHardHat, FaFootballBall, FaStar, FaArrowRight, FaQuoteLeft,
  FaCheckCircle, FaTruck, FaAward, FaHeadset, FaUsers
} from 'react-icons/fa';

export const metadata: Metadata = {
  title: 'Bin Garments – Premium Uniform Manufacturer | Kerala, India',
  description: 'Bin Garments is a leading uniform manufacturer supplying premium corporate, hotel, school, medical, and industrial uniforms across India and the Gulf.',
};

const services = [
  {
    icon: FaShirtsinbulk,
    title: 'Corporate Uniforms',
    desc: 'Professional shirts, trousers, blazers, and suits for offices, banks, airlines and corporates.',
    img: 'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?w=600&q=75&fit=crop',
  },
  {
    icon: FaHotel,
    title: 'Hotel & Hospitality',
    desc: 'Premium uniforms for front desk, housekeeping, F&B, concierge and spa staff.',
    img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=75&fit=crop',
  },
  {
    icon: FaMedkit,
    title: 'Medical & Healthcare',
    desc: 'Comfortable, hygienic scrubs, lab coats and nurse uniforms for hospitals and clinics.',
    img: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&q=75&fit=crop',
  },
  {
    icon: FaGraduationCap,
    title: 'School Uniforms',
    desc: 'Durable, affordable school uniforms in any colour, with logo embroidery available.',
    img: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=75&fit=crop',
  },
  {
    icon: FaHardHat,
    title: 'Industrial Workwear',
    desc: 'High-visibility safety gear, coveralls, and protective wear for industrial workers.',
    img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=75&fit=crop',
  },
  {
    icon: FaFootballBall,
    title: 'Sports Jerseys',
    desc: 'Custom-designed sports kits for football, cricket, basketball and corporate teams.',
    img: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&q=75&fit=crop',
  },
];

const stats = [
  { value: '12+', label: 'Years Experience' },
  { value: '500+', label: 'Happy Clients' },
  { value: '50K+', label: 'Uniforms Delivered' },
  { value: '20+', label: 'Countries Served' },
];

const galleryImages = [
  'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=600&q=75&fit=crop',
  'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&q=75&fit=crop',
  'https://images.unsplash.com/photo-1583500557309-ae5a1e65f63f?w=600&q=75&fit=crop',
  'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=600&q=75&fit=crop',
  'https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?w=600&q=75&fit=crop',
  'https://images.unsplash.com/photo-1599305446868-59e861c95d5d?w=600&q=75&fit=crop',
];

const testimonials = [
  {
    name: 'Ramesh Kumar',
    role: 'HR Manager, Spice Coast Hotels',
    rating: 5,
    text: 'Bin Garments delivered exceptional hotel uniforms on time and within budget. The quality and stitching were outstanding. Our staff loves the new look!',
  },
  {
    name: 'Faisal Al Mansoori',
    role: 'Operations Director, Gulf Malls LLC',
    rating: 5,
    text: 'We have been sourcing corporate uniforms from Bin Garments for 4 years. Consistently high quality, great fabrics, and responsive customer service.',
  },
  {
    name: 'Priya Nair',
    role: 'Principal, Sunrise International School',
    rating: 5,
    text: 'The school uniforms were precisely as per our specifications. Logo embroidery was crisp and the fabric is comfortable for children. Highly recommended!',
  },
];

const whyUs = [
  { icon: FaAward, title: 'Premium Fabrics', desc: 'We source only the best breathable, durable fabrics from certified suppliers.' },
  { icon: FaTruck, title: 'On-Time Delivery', desc: 'Committed to timely delivery for every order, no matter the size.' },
  { icon: FaUsers, title: 'Expert Team', desc: '50+ skilled tailors, designers and quality inspectors under one roof.' },
  { icon: FaHeadset, title: '24/7 Support', desc: 'Our dedicated customer support team is always ready to assist you.' },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Slider */}
      <HeroSlider />

      {/* 2. Welcome / Intro */}
      <section className="section-pad" style={{ background: '#fff' }}>
        <div className="container-custom">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 60, alignItems: 'center' }}>
            <div>
              <div className="gold-tag" style={{ marginBottom: 12 }}>Who We Are</div>
              <h2 className="section-heading" style={{ marginBottom: 16 }}>Welcome to<br /><span style={{ color: 'var(--gold)' }}>Bin Garments</span></h2>
              <div className="divider-gold" style={{ marginBottom: 24 }} />
              <p style={{ color: 'var(--text-gray)', lineHeight: 1.9, marginBottom: 20, fontFamily: 'Inter, sans-serif' }}>
                Established in Veloor, Kerala, Bin Garments is a premium manufacturer and exporter of uniforms and bespoke workwear. With over 12 years of experience, we serve hospitality groups, corporate houses, schools, hospitals and industrial companies across India and the Gulf.
              </p>
              <p style={{ color: 'var(--text-gray)', lineHeight: 1.9, marginBottom: 32, fontFamily: 'Inter, sans-serif' }}>
                Our in-house design studio, state-of-the-art stitching facility, and strict quality control ensure that every garment we deliver meets the highest standards of craftsmanship.
              </p>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                <Link href="/about" className="btn-primary">Discover Our Story</Link>
                <Link href="/quote" className="btn-outline" style={{ color: 'var(--navy)', borderColor: 'var(--navy)' }}>Get a Quote</Link>
              </div>
            </div>
            <div style={{ position: 'relative' }}>
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80&fit=crop"
                alt="Bin Garments manufacturing facility"
                style={{ width: '100%', borderRadius: 4, objectFit: 'cover', height: 420 }}
                loading="lazy"
              />
              {/* Floating badge */}
              <div style={{
                position: 'absolute',
                bottom: -24,
                left: -24,
                background: 'var(--navy)',
                color: '#fff',
                padding: '24px 28px',
                borderRadius: 4,
                boxShadow: '0 10px 30px rgba(26,39,68,0.3)',
              }}>
                <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '2rem', fontWeight: 800, color: 'var(--gold)' }}>12+</div>
                <div style={{ fontSize: '0.8rem', fontFamily: 'Inter, sans-serif', color: 'rgba(255,255,255,0.7)' }}>Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services */}
      <section className="section-pad" style={{ background: 'var(--warm-white)' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', marginBottom: 54 }}>
            <div className="gold-tag" style={{ marginBottom: 12 }}>What We Offer</div>
            <h2 className="section-heading">Our Uniform Categories</h2>
            <div className="divider-gold" style={{ margin: '16px auto 20px' }} />
            <p className="section-subheading" style={{ margin: '0 auto' }}>
              From premium corporate suites to durable safety clothing — we manufacture uniforms for every industry and budget.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 28 }}>
            {services.map((s) => (
              <Link key={s.title} href="/services" className="service-card">
                <div style={{ height: 200, overflow: 'hidden' }}>
                  <img
                    src={s.img}
                    alt={s.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    loading="lazy"
                  />
                </div>
                <div style={{ padding: '24px 24px 28px' }}>
                  <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                    <div className="service-icon-bg">
                      <s.icon size={22} color="#fff" />
                    </div>
                    <div>
                      <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.15rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 8 }}>
                        {s.title}
                      </h3>
                      <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem', lineHeight: 1.7, fontFamily: 'Inter, sans-serif' }}>
                        {s.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link href="/services" className="btn-primary">
              View All Services <FaArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Stats Banner */}
      <section style={{ background: 'var(--navy)' }}>
        <div className="container-custom">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
            {stats.map((s, i) => (
              <div key={i} className="stat-card">
                <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 800, color: 'var(--gold)', lineHeight: 1 }}>
                  {s.value}
                </div>
                <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.9rem', marginTop: 8, fontFamily: 'Inter, sans-serif', letterSpacing: '0.04em' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="section-pad" style={{ background: '#fff' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', marginBottom: 54 }}>
            <div className="gold-tag" style={{ marginBottom: 12 }}>Why Bin Garments</div>
            <h2 className="section-heading">Trusted by 500+ Businesses</h2>
            <div className="divider-gold" style={{ margin: '16px auto' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 32 }}>
            {whyUs.map((w, i) => (
              <div key={i} style={{
                padding: '36px 28px',
                border: '1px solid var(--border)',
                borderRadius: 4,
                textAlign: 'center',
                transition: 'all 0.3s',
              }}>
                <div style={{
                  width: 64,
                  height: 64,
                  background: 'var(--navy)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                }}>
                  <w.icon size={26} color="var(--gold)" />
                </div>
                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 12 }}>
                  {w.title}
                </h3>
                <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem', lineHeight: 1.7, fontFamily: 'Inter, sans-serif' }}>
                  {w.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Gallery Preview */}
      <section className="section-pad" style={{ background: 'var(--warm-white)' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="gold-tag" style={{ marginBottom: 12 }}>Our Work</div>
            <h2 className="section-heading">Gallery Highlights</h2>
            <div className="divider-gold" style={{ margin: '16px auto' }} />
            <p className="section-subheading" style={{ margin: '0 auto' }}>
              Real uniforms, real clients. A glimpse into the work that defines our quality.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {galleryImages.map((img, i) => (
              <Link key={i} href="/gallery" className="gallery-item" style={{
                height: i < 2 ? 280 : 200,
                display: 'block',
                textDecoration: 'none',
              }}>
                <img className="gallery-img" src={img} alt={`Bin Garments gallery ${i + 1}`} loading="lazy" />
                <div className="gallery-overlay">
                  <div style={{ color: '#fff', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: 'Inter' }}>View Gallery</div>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <Link href="/gallery" className="btn-primary">
              View Full Gallery <FaArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Testimonials */}
      <section className="section-pad" style={{ background: '#fff' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', marginBottom: 50 }}>
            <div className="gold-tag" style={{ marginBottom: 12 }}>What Clients Say</div>
            <h2 className="section-heading">Customer Testimonials</h2>
            <div className="divider-gold" style={{ margin: '16px auto' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 28 }}>
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-card">
                <FaQuoteLeft size={28} color="var(--gold)" style={{ marginBottom: 16 }} />
                <p style={{ color: 'var(--text-gray)', lineHeight: 1.8, fontSize: '0.95rem', fontFamily: 'Inter, sans-serif', marginBottom: 24 }}>
                  "{t.text}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{
                    width: 48,
                    height: 48,
                    background: 'var(--navy)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'Playfair Display, serif',
                    fontWeight: 700,
                    fontSize: '1.1rem',
                    color: 'var(--gold)',
                  }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, color: 'var(--navy)', fontSize: '0.95rem' }}>{t.name}</div>
                    <div style={{ color: 'var(--text-gray)', fontSize: '0.8rem', fontFamily: 'Inter, sans-serif' }}>{t.role}</div>
                    <div style={{ display: 'flex', gap: 3, marginTop: 4 }}>
                      {Array.from({ length: t.rating }).map((_, s) => (
                        <FaStar key={s} size={12} color="var(--gold)" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA Banner */}
      <section style={{
        background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 50%, var(--maroon) 100%)',
        padding: '80px 24px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(201,168,76,0.08) 0%, transparent 60%), radial-gradient(circle at 80% 50%, rgba(201,168,76,0.08) 0%, transparent 60%)',
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="gold-tag" style={{ marginBottom: 16, color: 'var(--gold)' }}>Start Today</div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, color: '#fff', marginBottom: 20 }}>
            Ready to Outfit Your Team?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.05rem', marginBottom: 36, fontFamily: 'Inter, sans-serif', maxWidth: 520, margin: '0 auto 36px' }}>
            Get a free consultation and custom quote within 24 hours. Minimum order starts from just 20 pieces.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/quote" className="btn-primary">Request a Free Quote</Link>
            <a
              href="https://wa.me/919876543210?text=Hello!%20I'd%20like%20to%20enquire%20about%20uniforms."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
