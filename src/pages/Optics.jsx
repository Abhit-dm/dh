import { ArrowRight, Eye, Gem, Glasses, HeartHandshake } from 'lucide-react';
import { Link } from 'react-router-dom';
import useDepartmentCursorMotion from '../hooks/useDepartmentCursorMotion.js';

const frameBrands = [
  { name: 'Zoemiller', file: 'zoemiller.png' },
  { name: 'Titan', file: 'titan.png' },
  { name: 'IDEE', file: 'idee.png' },
  { name: 'IFUS', file: 'ifus.png' },
  { name: 'Image', file: 'image.png' },
  { name: 'Opium', file: 'opium.png' },
  { name: 'Hashtag', file: 'hashtag.png' },
  { name: 'Royal Enfield', file: 'royal-enfield.png' },
  { name: 'Police', file: 'police.png' },
  { name: 'Skyla', file: 'skyla.png' },
];

const lensBrands = [
  { name: 'Zeiss', file: 'zeiss.png' },
  { name: 'Crizal esilor', file: 'crizal-esilor.png' },
  { name: 'Nikon', file: 'nikon.png' },
  { name: 'Neyon', file: 'neyon.png' },
];

const features = [
  { icon: Eye, title: 'Expert Eye Care', text: 'Professional guidance for your vision needs.' },
  { icon: Glasses, title: 'Wide Frame Collection', text: 'Styles for every age and personality.' },
  { icon: Gem, title: 'Precision Lenses', text: 'Advanced lens options from reputed brands.' },
  { icon: HeartHandshake, title: 'Personalised Service', text: 'Helping you find your perfect eyewear.' },
];

const eyeTestPath = '/appointment?department=Eye%20Care';

function BrandGrid({ brands, label }) {
  return (
    <ul className="optics-brand-grid" aria-label={label}>
      {brands.map((brand) => (
        <li className="optics-brand-tile" key={brand.name}>
          <img src={`/images/optics/brands/${brand.file}`} alt={brand.name} loading="lazy" />
        </li>
      ))}
    </ul>
  );
}

export default function Optics() {
  const cursorMotionHandlers = useDepartmentCursorMotion();
  return (
    <main className="optics-page cursor-motion-page" {...cursorMotionHandlers}>
      <section className="optics-hero" aria-labelledby="optics-hero-title">
        <div className="optics-hero-copy">
          <h1 id="optics-hero-title">
            <span className="optics-line optics-line-see">See Better.</span>
            <span className="optics-line optics-line-look">Look Better.</span>
          </h1>
          <p>
            Discover eyewear that matches your personality. Premium frames, advanced lenses and
            expert optical care under one roof.
          </p>
          <div className="optics-hero-actions">
            <a className="optics-btn optics-btn-primary" href="#frame-brands">
              Explore Frames <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="optics-btn optics-btn-outline" href="#lens-brands">
              Explore Lenses <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <figure className="optics-hero-photo">
          <img src="/images/optics/hero-family.jpg" alt="A smiling family wearing eyeglasses." />
        </figure>
      </section>

      <section className="optics-frames" id="frame-brands" aria-labelledby="frame-brands-title">
        <div className="optics-container">
          <h2 className="optics-heading" id="frame-brands-title">Our Frame Brands</h2>
          <p className="optics-subheading">A Stylish Range from Trusted Brands</p>
          <div className="optics-frames-layout">
            <BrandGrid brands={frameBrands} label="Frame brands" />
            <aside className="optics-frames-aside">
              <p className="optics-script">Frames for every style...</p>
              <img src="/images/optics/frames-glasses.jpg" alt="Black eyeglass frames on a table." loading="lazy" />
            </aside>
          </div>
        </div>
      </section>

      <section className="optics-lens" id="lens-brands" aria-labelledby="lens-title">
        <div className="optics-container">
          <div className="optics-lens-banner">
            <div className="optics-lens-copy">
              <h2 className="optics-lens-title" id="lens-title">Advanced Lens Technology</h2>
              <p>For clearer, sharper and more comfortable vision.</p>
              <a className="optics-btn optics-btn-primary" href="#lens-brands">
                Explore Lenses <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="optics-lens-visual">
              <img src="/images/optics/lens.jpg" alt="" loading="lazy" />
            </div>
            <div className="optics-lens-brands">
              <h2 className="optics-heading optics-heading-sm">Our Lens Brands</h2>
              <BrandGrid brands={lensBrands} label="Lens brands" />
            </div>
          </div>
        </div>
      </section>

      <section className="optics-why" aria-labelledby="why-title">
        <div className="optics-container">
          <h2 className="optics-heading" id="why-title">Why Choose DH Opticals?</h2>
          <div className="optics-features">
            {features.map(({ icon: Icon, title, text }) => (
              <article className="optics-feature" key={title}>
                <span className="optics-feature-icon">
                  <Icon size={40} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="optics-cta" aria-labelledby="optics-cta-title">
        <div className="optics-container">
          <div className="optics-cta-banner">
            <div>
              <h2 id="optics-cta-title">Step into a world of clear vision</h2>
              <p>Visit our Opticals section at DH Hospitals today!</p>
              <Link className="optics-btn optics-btn-primary" to={eyeTestPath}>
                Book Your Eye Test <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <img src="/images/optics/cta-glasses.jpg" alt="" loading="lazy" />
          </div>
        </div>
      </section>
    </main>
  );
}
