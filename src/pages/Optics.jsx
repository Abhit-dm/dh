import { ArrowUpRight, Glasses, ScanEye, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageIntro } from '../components/PageIntro.jsx';
import CallToAction from '../components/CallToAction.jsx';
import useDepartmentCursorMotion from '../hooks/useDepartmentCursorMotion.js';

const frameBrands = [
  'Zoemiller',
  'Titan',
  'IDEE',
  'IFUS',
  'image',
  'Opium',
  'Hashtag',
  'Royal Enfield',
  'Police',
  'Skyla',
];

const lensBrands = ['Zeiss', 'Crizal', 'Nikon', 'Neyon'];

export default function Optics() {
  const cursorMotionHandlers = useDepartmentCursorMotion();
  return (
    <>
      <main className="department-care-page cursor-motion-page" {...cursorMotionHandlers}>
        {/* Photo: "Trial frames" by Boros.i, Wikimedia Commons, CC BY-SA 4.0 */}
        <PageIntro
          eyebrow="DH Optics"
          title="Our integrated optical shop."
          description="Prescription glasses, optical frames and lenses, sunglasses, vision accessories, and contact lens consultation and fitting."
          image="/images/optics-trial-frame.jpg"
          imageAlt="Trial frames used in an optical eye test."
        />
        <section className="section">
          <div className="container">
            <img
              className="optics-logo"
              src="/images/dh-optics-logo.png"
              alt="DH Optics logo"
              width={900}
              height={547}
              loading="lazy"
            />
          </div>
        </section>
        <section className="section eye-care-points">
          <div className="container eye-care-points-inner">
            <div>
              <span className="eyebrow">Optical services</span>
              <h2>What DH Optics offers.</h2>
            </div>
            <div className="eye-point">
              <Glasses size={24} />
              <h3>Prescription Glasses</h3>
            </div>
            <div className="eye-point">
              <ScanEye size={24} />
              <h3>Optical Frames &amp; Lenses</h3>
            </div>
            <div className="eye-point">
              <Sparkles size={24} />
              <h3>Sunglasses &amp; Vision Accessories</h3>
            </div>
            <div className="eye-point">
              <ScanEye size={24} />
              <h3>Contact Lens Care</h3>
              <p>Contact Lens Consultation &amp; Fitting</p>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <span className="eyebrow">Frame brands</span>
            <h2>Our frame brands.</h2>
            <ul className="optics-brand-grid" aria-label="Frame brands">
              {frameBrands.map((brand) => (
                <li className="optics-brand-tile" key={brand}>{brand}</li>
              ))}
            </ul>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <span className="eyebrow">Lens brands</span>
            <h2>Our lens brands.</h2>
            <ul className="optics-brand-grid" aria-label="Lens brands">
              {lensBrands.map((brand) => (
                <li className="optics-brand-tile" key={brand}>{brand}</li>
              ))}
            </ul>
          </div>
        </section>
        <section className="section">
          <div className="container service-detail-copy">
            <span className="eyebrow">Eye Care appointments</span>
            <h2>Book an eye-care appointment.</h2>
            <Link className="button" to="/appointment?department=Eye%20Care">
              Book Eye Appointment <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <CallToAction />
    </>
  );
}
