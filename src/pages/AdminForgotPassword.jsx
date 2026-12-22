import { useState } from 'react';
import { ArrowLeft, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { adminRequest } from '../lib/adminApi.js';

export default function AdminForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;
    setError('');
    setIsSubmitting(true);
    try {
      const result = await adminRequest('/api/admin/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });
      setMessage(result.message);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="admin-login-page">
      <section className="admin-login-card glass-auth-card">
        <span className="eyebrow">Doctor & administrator login</span>
        <div className="admin-login-icon"><Mail size={25} aria-hidden="true" /></div>
        <h1>Forgot your password?</h1>
        <p>Enter the email address on your account. We will send a link to choose a new password. The link expires in 30 minutes.</p>
        {message ? (
          <div className="form-success" role="status">{message}</div>
        ) : (
          <form onSubmit={handleSubmit}>
            <label className="admin-field">
              <span>Email address</span>
              <input
                autoComplete="username"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>
            {error && <div className="form-error" role="alert">{error}</div>}
            <button className="button admin-login-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending…' : 'Send reset link'}
            </button>
          </form>
        )}
        <Link className="admin-back-link" to="/admin/login"><ArrowLeft size={15} aria-hidden="true" /> Back to sign in</Link>
      </section>
    </main>
  );
}
