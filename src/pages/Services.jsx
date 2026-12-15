import { useState } from 'react';
import { PageIntro } from '../components/PageIntro.jsx';
import SpecializationGrid from '../components/SpecializationGrid.jsx';
import { specializations } from '../data/specializations.js';

export default function Services() {
  const [selectedService, setSelectedService] = useState('all');
  const visibleServices = selectedService === 'all'
    ? specializations
    : specializations.filter(({ slug }) => slug === selectedService);

  return (
    <main>
      <PageIntro
        eyebrow="Our Services"
        title="Services at DH Hospitals"
        description="Browse our departments and choose a service to learn more."
      />
      <div className="container services-filter-wrap">
        <label htmlFor="services-filter">Browse services</label>
        <select
          id="services-filter"
          value={selectedService}
          aria-controls="services-grid"
          onChange={(event) => setSelectedService(event.target.value)}
        >
          <option value="all">All services</option>
          {specializations.map(({ slug, name }) => (
            <option key={slug} value={slug}>{name}</option>
          ))}
        </select>
      </div>
      <SpecializationGrid
        key={selectedService}
        id="services-grid"
        sectionClassName="services-catalog-section"
        eyebrow="Explore our departments"
        title="Find the care you need."
        description="Select a department to view its services and appointment information."
        items={visibleServices}
        ariaLive
      />
    </main>
  );
}
