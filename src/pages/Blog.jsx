import { ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageIntro, SectionHeading } from '../components/PageIntro.jsx';
import CallToAction from '../components/CallToAction.jsx';
import Reveal from '../components/Reveal.jsx';

const careGuides = [
  {
    category: 'Child Care',
    title: 'Pediatric care through the growing years',
    description:
      'DH Hospitals describes pediatric services for newborns, infants, and adolescents up to 18 years old.',
    image: '/images/index-about.webp',
    alt: 'Child care services at DH Hospitals',
    to: '/child-care',
    link: 'Explore Child Care',
  },
  {
    category: 'Eye Care',
    title: 'Vision screening and eye services',
    description:
      'Learn about the vision screening, cataract surgery, and LASIK services listed by DH Hospitals.',
    image: '/images/vision-screening.webp',
    alt: 'Vision screening service at DH Hospitals',
    to: '/eye-care',
    link: 'Explore Eye Care',
  },
  {
    category: 'Dental Care',
    title: 'An overview of dental services',
    description:
      'Explore the general dentistry, dental implants, cosmetic dentistry, and oral surgery services listed by DH Hospitals.',
    image: '/images/general-dentistry.webp',
    alt: 'Dental services at DH Hospitals',
    to: '/dental-care',
    link: 'Explore Dental Care',
  },
];

function formatDate(value) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function Blog() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    let active = true;
    fetch('/api/public/blog-posts')
      .then((response) => (response.ok ? response.json() : { data: [] }))
      .then((result) => { if (active) setPosts(result.data ?? []); })
      .catch(() => { if (active) setPosts([]); });
    return () => { active = false; };
  }, []);

  return (
    <main>
      <PageIntro
        eyebrow="Health Guides"
        title="Care information from DH Hospitals."
        description="Explore summaries of pediatric, eye-care, and dental services published by the hospital."
        image="/images/index-about-2.webp"
        imageAlt="Healthcare services at DH Hospitals"
      />
      <section className="section blog-section">
        <div className="container">
          <SectionHeading
            eyebrow="Hospital care notes"
            title="Explore our care guides."
            description="These summaries reflect service information from the DH Hospitals website; contact the hospital for individual enquiries."
          />
          {posts.length > 0 && (
            <>
              <SectionHeading
                eyebrow="From our doctors"
                title="Articles by DH Hospitals doctors."
              />
              <div className="blog-grid">
                {posts.map((post, index) => (
                  <Reveal key={post.slug} delay={index * 100}>
                    <article className="blog-card glass-blog-card">
                      {post.coverImage && (
                        <Link className="blog-image" to={`/blog/${post.slug}`} aria-label={post.title}>
                          <img src={post.coverImage} alt="" loading="lazy" decoding="async" />
                        </Link>
                      )}
                      <div className="blog-card-copy">
                        <span className="blog-category">{post.author?.name ?? 'DH Hospitals'} · {formatDate(post.publishedAt)}</span>
                        <h2>{post.title}</h2>
                        <p>{post.excerpt}</p>
                        <Link className="text-link" to={`/blog/${post.slug}`}>
                          Read article <ArrowUpRight size={15} aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </>
          )}
          <div className="blog-grid">
            {careGuides.map((guide, index) => (
              <Reveal key={guide.title} delay={index * 100}>
                <article className="blog-card">
                  <Link
                    className="blog-image"
                    to={guide.to}
                    aria-label={`${guide.link}: ${guide.title}`}
                  >
                    <img src={guide.image} alt={guide.alt} loading="lazy" decoding="async" />
                  </Link>
                  <div className="blog-card-copy">
                    <span className="blog-category">{guide.category}</span>
                    <h2>{guide.title}</h2>
                    <p>{guide.description}</p>
                    <Link className="text-link" to={guide.to}>
                      {guide.link} <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CallToAction eyebrow="Questions about our services?" />
    </main>
  );
}
