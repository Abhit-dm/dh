import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import CallToAction from '../components/CallToAction.jsx';

export default function NotFound() {
  return (
    <>
      <main className="department-care-page">
        <section className="section">
          <div className="container service-detail-copy">
            <span className="eyebrow">Error 404</span>
            <h1>We couldn&apos;t find that page.</h1>
            <p>
              The address may have changed or been mistyped. You can return to the home page,
              browse our services, or send an appointment enquiry.
            </p>
            <div className="cta-actions">
              <Link className="button" to="/">
                Go to home page <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link className="button" to="/services">
                Browse services <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link className="button" to="/appointment">
                Book an appointment <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <CallToAction />
    </>
  );
}
