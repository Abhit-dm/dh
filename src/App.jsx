import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import FloatingActions from './components/FloatingActions.jsx';
import useHospitalSettings from './hooks/useHospitalSettings.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import FamilyHealthCare from './pages/FamilyHealthCare.jsx';
import Testimonials from './pages/Testimonials.jsx';
import ChildCare from './pages/ChildCare.jsx';
import EyeCare from './pages/EyeCare.jsx';
import Optics from './pages/Optics.jsx';
import DentalCare from './pages/DentalCare.jsx';
import Doctors from './pages/Doctors.jsx';
import Gallery from './pages/Gallery.jsx';
import Contact from './pages/Contact.jsx';
import Blog from './pages/Blog.jsx';
import Appointment from './pages/Appointment.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import DoctorProfile from './pages/DoctorProfile.jsx';
import Services from './pages/Services.jsx';
import ServiceDepartment from './pages/ServiceDepartment.jsx';
import BlogPost from './pages/BlogPost.jsx';
import AdminForgotPassword from './pages/AdminForgotPassword.jsx';
import AdminResetPassword from './pages/AdminResetPassword.jsx';
import NotFound from './pages/NotFound.jsx';

const pageDetails = {
  '/': {
    title: 'DH Hospitals | Child, Eye & Dental Care',
    description:
      'DH Hospitals provides family healthcare information and appointment enquiries in Penamaluru, Vijayawada - 521139.',
  },
  '/about': {
    title: 'About Us | DH Hospitals',
    description: 'About DH Hospitals and its departments in Penamaluru, Vijayawada - 521139.',
  },
  '/services': {
    title: 'Our Services | DH Hospitals',
    description: 'Browse DH Hospitals departments and service information in Penamaluru, Vijayawada - 521139.',
  },
  '/family-healthcare': {
    title: 'Family Health Care | DH Hospitals',
    description:
      'Explore published DH Hospitals services supporting healthcare across different stages of life.',
  },
  '/testimonials': {
    title: 'Google Reviews | DH Hospitals',
    description:
      'Google patient reviews for DH Hospitals are shown only when an authorized source is configured.',
  },
  '/child-care': {
    title: 'Child Care | DH Hospitals',
    description:
      'Explore child care information and appointments at DH Hospitals.',
  },
  '/eye-care': {
    title: 'Eye Care | DH Hospitals',
    description: 'Explore eye care, cataract and glaucoma surgery, LASIK and consultations.',
  },
  '/optics': {
    title: 'DH Optics | DH Hospitals',
    description: 'Prescription glasses, optical frames and lenses, sunglasses, and contact lens consultation at DH Optics.',
  },
  '/dental-care': {
    title: 'Dental Care | DH Hospitals',
    description: 'Explore dental services listed by DH Hospitals.',
  },
  '/ent': {
    title: 'ENT | DH Hospitals',
    description: 'Explore ENT department information and appointment enquiries at DH Hospitals.',
  },
  '/general-surgeries': {
    title: 'General & Laparoscopic Surgeries | DH Hospitals',
    description: 'Explore general and laparoscopic surgery department information and appointment enquiries at DH Hospitals.',
  },
  '/pediatric-surgeries': {
    title: 'Pediatric Surgeries | DH Hospitals',
    description: 'Explore pediatric surgery department information and appointment enquiries at DH Hospitals.',
  },
  '/obstetrics-gynecology': {
    title: 'Obstetrics & Gynecology | DH Hospitals',
    description: 'Explore obstetrics and gynecology department information at DH Hospitals.',
  },
  '/general-medicine': {
    title: 'General Medicine | DH Hospitals',
    description: 'Explore general medicine department information and appointment enquiries at DH Hospitals.',
  },
  '/doctors': {
    title: 'Our Doctors | DH Hospitals',
    description: 'Meet the doctors listed by DH Hospitals.',
  },
  '/gallery': {
    title: 'Gallery | DH Hospitals',
    description: 'View DH Hospitals and service photographs.',
  },
  '/contact': {
    title: 'Contact Us | DH Hospitals',
    description: 'Contact DH Hospitals in Penamaluru, Vijayawada - 521139.',
  },
  '/blog': {
    title: 'Health Guides | DH Hospitals',
    description:
      'Explore pediatric, eye-care and dental service information from DH Hospitals.',
  },
  '/appointment': {
    title: 'Appointment Enquiry | DH Hospitals',
    description:
      'Send an appointment enquiry to DH Hospitals. Submission does not confirm a booking.',
  },
  '/admin': {
    title: 'Administrator | DH Hospitals',
    description: 'Secure DH Hospitals website and appointment management.',
  },
  '/admin/login': {
    title: 'Administrator Login | DH Hospitals',
    description: 'Secure sign in for authorized DH Hospitals administrators.',
  },
};

const notFoundDetails = {
  title: 'Page not found | DH Hospitals',
  description: 'This page is not available on the DH Hospitals website.',
};

function PageEffects() {
  const location = useLocation();
  const { contact } = useHospitalSettings();

  useEffect(() => {
    const pagePath = location.pathname.replace(/\/+$/, '') || '/';
    const isDynamicPage = pagePath.startsWith('/doctors/') || pagePath.startsWith('/blog/');
    const isNotFound = !pageDetails[pagePath] && !isDynamicPage;
    const details = pagePath.startsWith('/doctors/')
      ? {
          title: 'Doctor Profile | DH Hospitals',
          description: 'View doctor qualifications and appointment information at DH Hospitals.',
        }
      : pageDetails[pagePath] || (isNotFound ? notFoundDetails : pageDetails['/']);
    const canonicalPath = isNotFound ? '/' : pagePath;
    const canonicalUrl = `https://dhhospitals.com${canonicalPath}`;
    document.title = details.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', details.description);

    const upsertMeta = (selector, attributes) => {
      let element = document.head.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        document.head.append(element);
      }
      for (const [name, value] of Object.entries(attributes)) {
        element.setAttribute(name, value);
      }
    };

    upsertMeta('meta[property="og:title"]', {
      property: 'og:title',
      content: details.title,
    });
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: details.description,
    });
    upsertMeta('meta[property="og:url"]', {
      property: 'og:url',
      content: canonicalUrl,
    });
    upsertMeta('meta[property="og:type"]', {
      property: 'og:type',
      content: 'website',
    });
    upsertMeta('meta[property="og:site_name"]', {
      property: 'og:site_name',
      content: 'DH Hospitals',
    });
    upsertMeta('meta[property="og:image"]', {
      property: 'og:image',
      content: 'https://dhhospitals.com/images/hospital-cover.webp',
    });
    upsertMeta('meta[name="twitter:card"]', {
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    upsertMeta('meta[name="robots"]', {
      name: 'robots',
      content: pagePath.startsWith('/admin') || isNotFound ? 'noindex, nofollow' : 'index, follow',
    });

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.append(canonical);
    }
    canonical.href = canonicalUrl;

    let structuredData = document.getElementById('hospital-structured-data');
    if (pagePath.startsWith('/admin')) {
      structuredData?.remove();
    } else {
      if (!structuredData) {
        structuredData = document.createElement('script');
        structuredData.id = 'hospital-structured-data';
        structuredData.type = 'application/ld+json';
        document.head.append(structuredData);
      }
      structuredData.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Hospital',
        name: 'DH Hospitals',
        url: 'https://dhhospitals.com/',
        image: 'https://dhhospitals.com/images/hospital-cover.webp',
        telephone: contact.phoneNumbers.map(({ number }) => number),
        email: contact.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: contact.address,
          addressLocality: 'Vijayawada',
          postalCode: '521139',
          addressCountry: 'IN',
        },
        sameAs: [
          'https://www.facebook.com/Dhclinic28',
          'https://www.instagram.com/dhhospitals/',
        ],
      });
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion && 'IntersectionObserver' in window) {
      const sections = document.querySelectorAll(
        '.page-transition main > section:not(.hero)',
      );
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('scroll-revealed');
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
      );
      sections.forEach((section) => observer.observe(section));

      const route = document.querySelector('.page-transition');
      const revealFocusedSection = (event) => {
        const section = event.target.closest('main > section');
        section?.classList.add('scroll-revealed');
      };
      route?.addEventListener('focusin', revealFocusedSection);

      if (location.hash) {
        requestAnimationFrame(() => {
          document
            .querySelector(location.hash)
            ?.scrollIntoView({ behavior: 'smooth' });
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      return () => {
        observer.disconnect();
        route?.removeEventListener('focusin', revealFocusedSection);
      };
    }

    if (location.hash) {
      requestAnimationFrame(() => {
        document
          .querySelector(location.hash)
          ?.scrollIntoView({ behavior: 'auto' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [contact.email, contact.phoneNumbers, location.pathname, location.hash]);

  return null;
}

export default function App() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <>
      <PageEffects />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      {!isAdmin && <Header />}
      {!isAdmin && <FloatingActions />}
      <div
        key={location.pathname}
        id="main-content"
        className={`page-transition${isAdmin ? ' admin-route-transition' : ''}`}
        tabIndex="-1"
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/family-healthcare" element={<FamilyHealthCare />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/child-care" element={<ChildCare />} />
          <Route path="/eye-care" element={<EyeCare />} />
          <Route path="/optics" element={<Optics />} />
          <Route path="/dental-care" element={<DentalCare />} />
          <Route path="/ent" element={<ServiceDepartment slug="ent" />} />
          <Route path="/general-surgeries" element={<ServiceDepartment slug="general-surgeries" />} />
          <Route path="/pediatric-surgeries" element={<ServiceDepartment slug="pediatric-surgeries" />} />
          <Route path="/obstetrics-gynecology" element={<ServiceDepartment slug="obstetrics-gynecology" />} />
          <Route path="/general-medicine" element={<ServiceDepartment slug="general-medicine" />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/doctors/:doctorId" element={<DoctorProfile />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/forgot-password" element={<AdminForgotPassword />} />
          <Route path="/admin/reset-password" element={<AdminResetPassword />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      {!isAdmin && <Footer />}
    </>
  );
}
