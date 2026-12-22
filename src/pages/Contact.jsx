import { Clock3, Mail, MapPin, Phone } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import useHospitalSettings from '../hooks/useHospitalSettings.jsx';
import { PageIntro, SectionHeading } from '../components/PageIntro.jsx';
import AppointmentForm from '../components/AppointmentForm.jsx';
import ContactMessageForm from '../components/ContactMessageForm.jsx';
import { getSpecializationSlug } from '../data/specializations.js';

const contactPagePhone = '9908533667';
const hospitalMapsUrl = 'https://maps.app.goo.gl/fBufK9F4fQeWiZocA';
const hospitalMapEmbedUrl = 'https://www.google.com/maps?q=16.4716768,80.7249695&output=embed';

export default function Contact() {
  const { contact } = useHospitalSettings();
  const [searchParams] = useSearchParams();
  const initialDepartment = getSpecializationSlug(searchParams.get('department'));

  return (
    <>
      <main>
        <PageIntro
          eyebrow="Contact Us"
          title="We’re here to help."
          description="Contact DH Hospitals for information or an appointment enquiry."
        />
        <section className="section contact-info-section">
          <div className="container">
            <SectionHeading
              eyebrow="Get in touch"
              title="DH Hospitals"
              description="Penamaluru, Vijayawada - 521139"
            />
            <div className="contact-card-grid">
              <article className="contact-card">
                <span className="contact-card-icon"><MapPin size={22} /></span>
                <h2>Visit us</h2>
                <p>{contact.address}</p>
                <a
                  className="text-link"
                  href={hospitalMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open in Maps <span aria-hidden="true">↗</span>
                </a>
              </article>
              <article className="contact-card">
                <span className="contact-card-icon"><Phone size={22} /></span>
                <h2>Call for Appointments</h2>
                <a href={`tel:${contact.phoneLink}`}>{contact.phone}</a>
                <a href={`tel:${contactPagePhone}`}>{contactPagePhone}</a>
              </article>
              <article className="contact-card">
                <span className="contact-card-icon"><Mail size={22} /></span>
                <h2>Email us</h2>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <p>For hospital enquiries.</p>
              </article>
              <article className="contact-card">
                <span className="contact-card-icon"><Clock3 size={22} /></span>
                <h2>Emergency Services Available 24/7</h2>
                {contact.hours.map((hours) => (
                  <p key={hours.days}><strong>{hours.days}</strong><br />{hours.time}</p>
                ))}
              </article>
            </div>
          </div>
        </section>
        <section className="section appointment-section" id="appointment">
          <div className="container appointment-layout">
            <div className="appointment-copy">
              <span className="eyebrow">Appointment enquiry</span>
              <h2>Tell us how we can help.</h2>
              <p>
                Complete the form to send an appointment request to the
                hospital. Requests remain pending until DH Hospitals confirms
                availability.
              </p>
              <div className="appointment-direct">
                <Phone size={18} />
                <span>Prefer to call?</span>
                <a href={`tel:${contact.phoneLink}`}>{contact.phone}</a>
              </div>
            </div>
            <AppointmentForm
              key={initialDepartment}
              initialDepartment={initialDepartment}
            />
          </div>
        </section>
        <section className="section contact-message-section">
          <div className="container contact-message-layout">
            <div className="contact-message-copy">
              <span className="eyebrow">Contact enquiry</span>
              <h2>Send us a message.</h2>
              <p>
                For non-urgent questions about the hospital or its services.
                Use the appointment form for scheduling enquiries.
              </p>
            </div>
            <ContactMessageForm />
          </div>
        </section>
        <section className="map-section">
          <div className="map-copy">
            <span className="eyebrow">Find us</span>
            <h2>DH Hospitals, Penamaluru.</h2>
            <p>{contact.address}</p>
          </div>
          <iframe
            title={`Map showing DH Hospitals at ${contact.address}`}
            src={hospitalMapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </section>
      </main>
    </>
  );
}
