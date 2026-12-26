import { PageIntro, SectionHeading } from '../components/PageIntro.jsx';
import DoctorCard from '../components/DoctorCard.jsx';
import CallToAction from '../components/CallToAction.jsx';
import usePublicDoctors from '../hooks/usePublicDoctors.js';
import useDepartmentCursorMotion from '../hooks/useDepartmentCursorMotion.js';

export default function DentalCare() {
  const { doctors } = usePublicDoctors('dental-care');
  const doctor = doctors.find((item) =>
    item.name.toLowerCase().includes('sai harshitha sunkavally'),
  );
  const cursorMotionHandlers = useDepartmentCursorMotion();
  const routineServices = [
    ['Routine Dental Check-ups', '/images/routine-dental-checkup.jpg', 'A dentist examining a patient during a routine check-up'],
    ['Pediatric Dentistry', '/images/pediatric-dentistry.jpg', 'A child receiving dental care'],
    ['Tooth-Colored Fillings', '/images/tooth-filling.jpg', 'Tooth-colored dental filling treatment'],
    ['Root Canal Treatment (RCT)', '/images/dental-crown.jpg', 'Dental restoration following root canal treatment'],
    // Photo: "Detached-dental-crown-view-a" by Wikimpan, Wikimedia Commons, CC BY-SA 4.0
    ['Crowns & Bridges', '/images/dental-crown-detached.jpg', 'A porcelain-metal dental crown'],
    ['Teeth Cleaning & Scaling', '/images/dental-scaling.jpg', 'A dentist treating a patient during a dental cleaning'],
    ['Gum Disease Treatment', '/images/gum-treatment.jpg', 'Gum disease dental treatment'],
    ['Tooth Extractions', '/images/oral-surgery.webp', 'Dental tooth extraction consultation'],
    ['Wisdom Tooth Management', '/images/wisdom-tooth.jpg', 'Wisdom tooth dental management'],
  ];
  const cosmeticServices = [
    ['Teeth Whitening', '/images/teeth-whitening.jpg', 'Teeth whitening treatment'],
    ['Smile Designing', '/images/smile-designing.jpg', 'Cosmetic smile design consultation'],
    ['Cosmetic Dentistry', '/images/cosmetic-dentistry.webp', 'Cosmetic dental consultation'],
    // Photo: "Dental veneer" by Clausgast, Wikimedia Commons, CC BY-SA 3.0
    ['Dental Veneers', '/images/dental-veneer-porcelain.jpg', 'Two porcelain dental veneers'],
    ['Gap Closure Procedures', '/images/gap-closure.jpg', 'Dental gap closure procedure'],
    ['Orthodontic Braces', '/images/orthodontic-treatment.jpg', 'Orthodontic braces'],
    // Photo: "SmileCareClub Aligner" by SmileCareClub, Wikimedia Commons, CC BY-SA 4.0
    ['Clear Aligners', '/images/clear-aligners-tray.png', 'A transparent dental aligner tray'],
    ['Invisalign Treatment', '/images/invisalign-treatment.jpg', 'Invisalign clear aligner treatment'],
  ];
  const implantServices = [
    ['Single Tooth Implants', '/images/dental-implants.webp', 'Single tooth dental implant'],
    ['Multiple Tooth Replacement', '/images/dental-multiple-implants.jpg', 'Multiple tooth dental replacement'],
    ['Implant-Supported Crowns', '/images/dental-implant-crown.jpg', 'Implant-supported dental crown'],
    ['Full Mouth Rehabilitation', '/images/full-mouth-rehabilitation.jpg', 'Full mouth dental rehabilitation'],
  ];
  return (
    <>
      <main className="department-care-page cursor-motion-page" {...cursorMotionHandlers}>
        <PageIntro
          eyebrow="Dental Care"
          title="Dental services for your family."
          description="Explore dental services and care at DH Hospitals."
          image="/images/general-dentistry.webp"
          imageAlt="General dentistry services"
        />
        <section className="section specialist-section">
          <div className="container specialist-layout">
            <div>
              <span className="eyebrow">Led by Dr. Sai Harshitha Sunkavally</span>
              <h2>Head of Dental Department</h2>
            </div>
            {doctor && (
              <div className="dental-specialist-profile">
                <DoctorCard doctor={doctor} />
                <div className="dental-doctor-bio">
                  <h3>About Dr. Sai Harshitha Sunkavally</h3>
                  <p>
                    Dr. Sai Harshitha Sunkavally leads the Dental Department at DH Hospitals,
                    overseeing comprehensive oral healthcare for both children and adults. Under
                    her supervision, a team of experienced dental specialists in Pedodontics
                    (pediatric dentistry), Orthodontics, Endodontics (root canal treatments),
                    Periodontics, and Oral &amp; Maxillofacial Surgery—provides complete,
                    multi-specialty dental care under one roof.
                  </p>
                  <p>
                    Combining modern dental technology with a gentle, patient-friendly approach,
                    Dr. Sai Harshitha ensures a comfortable, stress-free experience—from routine
                    pediatric dental check-ups and preventive care to advanced restorative and
                    corrective treatments.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
        <section className="section dental-services-section">
          <div className="container">
            <SectionHeading
              eyebrow="Our dental services"
              title="Complete dental care."
            />
            {[
              ['Routine Dental Services', routineServices],
              ['Cosmetic and Advanced Dental Services', cosmeticServices],
              ['Dental Implant Services', implantServices],
            ].map(([title, services]) => (
              <div key={title} style={{ marginBottom: '44px' }}>
                <h3 style={{ marginBottom: '16px' }}>{title}</h3>
                <div className="care-option-grid">
                  {services.map((service) => {
                    const [name, image, alt] = service;
                    return (
                      <article className="care-option-card" key={name}>
                        {image && <img className="dental-service-image" src={image} alt={alt} loading="lazy" decoding="async" />}
                        <h3>{name}</h3>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
            <p>
              Whether you require routine dental care, cosmetic smile enhancement,
              orthodontic treatment, or dental implants, our team is committed to
              providing exceptional care tailored to your individual needs.
            </p>
          </div>
        </section>
        <section className="section testimonials-section">
          <div className="container">
            <SectionHeading
              eyebrow="Dental Care"
              title="Patient feedback"
            />
            <article className="testimonial-placeholder">
              <p>Gentle, patient-friendly care, especially with children.</p>
              <span>Dental Care</span>
            </article>
          </div>
        </section>
        <CallToAction eyebrow="Dental care appointments" />
      </main>
    </>
  );
}
