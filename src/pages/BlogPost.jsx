import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PageIntro } from '../components/PageIntro.jsx';
import CallToAction from '../components/CallToAction.jsx';

function formatDate(value) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function BlogPost() {
  const { slug } = useParams();
  const [state, setState] = useState({ status: 'loading', post: null });

  useEffect(() => {
    let active = true;
    setState({ status: 'loading', post: null });
    fetch(`/api/public/blog-posts?slug=${encodeURIComponent(slug)}`)
      .then((response) => (response.ok ? response.json() : { data: [] }))
      .then((result) => {
        if (!active) return;
        const post = result.data?.[0] ?? null;
        setState({ status: post ? 'ready' : 'missing', post });
      })
      .catch(() => { if (active) setState({ status: 'missing', post: null }); });
    return () => { active = false; };
  }, [slug]);

  if (state.status === 'loading') {
    return <main className="section"><div className="container">Loading article…</div></main>;
  }

  if (state.status === 'missing') {
    return (
      <main className="section">
        <div className="container">
          <h1>Article not found.</h1>
          <p><Link className="text-link" to="/blog">Back to health guides</Link></p>
        </div>
      </main>
    );
  }

  const { post } = state;
  const paragraphs = post.content.split(/\n\s*\n/).filter(Boolean);

  return (
    <main>
      <PageIntro
        eyebrow={`${post.author?.name ?? 'DH Hospitals'} · ${formatDate(post.publishedAt)}`}
        title={post.title}
        description={post.excerpt}
      />
      <section className="section blog-article-section">
        <div className="container blog-article">
          {post.coverImage && <img className="blog-article-cover" src={post.coverImage} alt="" />}
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <p><Link className="text-link" to="/blog">Back to health guides</Link></p>
        </div>
      </section>
      <CallToAction eyebrow="Questions about this article?" />
    </main>
  );
}
