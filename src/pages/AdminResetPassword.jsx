import { useState } from 'react';
import { CheckCircle2, KeyRound } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { adminRequest } from '../lib/adminApi.js';

const MIN_PASSWORD_LENGTH = 16;

export default function AdminResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') ?? '';
  const [values, setValues] = useState({ newPassword: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;
    setError('');
    if (values.newPassword.length < MIN_PASSWORD_LENGTH) {
      setError(`Use at least ${MIN_PASSWORD_LENGTH} characters.`);
      return;
    }
    if (values.newPassword !== values.confirmPassword) {
      setError('The two passwords do not match.');
      return;
    }
    setIsSubmitting(true);
    try {
      await adminRequest('/api/admin/auth/reset-password', {
        method: 'POST',
        body: JSON.stringify({ token, newPassword: values.newPassword }),
      });
      setIsDone(true);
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
        <div className="admin-login-icon">{isDone ? <CheckCircle2 size={25} aria-hidden="true" /> : <KeyRound size={25} aria-hidden="true" />}</div>
        {isDone ? (
          <>
            <h1>Password updated</h1>
            <p>Your new password is saved. Sign in with it to continue.</p>
            <Link className="button admin-login-submit" to="/admin/login">Go to sign in</Link>
          </>
        ) : !token ? (
          <>
            <h1>Reset link missing</h1>
            <p>Open the link from your reset email, or request a new one.</p>
            <Link className="admin-back-link" to="/admin/forgot-password">Request a new link</Link>
          </>
        ) : (
          <>
            <h1>Choose a new password</h1>
            <p>Use at least {MIN_PASSWORD_LENGTH} characters. Your other signed-in sessions will be ended.</p>
            <form onSubmit={handleSubmit}>
              <label className="admin-field">
                <span>New password</span>
                <input autoComplete="new-password" type="password" required minLength={MIN_PASSWORD_LENGTH} value={values.newPassword} onChange={(event) => setValues((current) => ({ ...current, newPassword: event.target.value }))} />
              </label>
              <label className="admin-field">
                <span>Confirm new password</span>
                <input autoComplete="new-password" type="password" required minLength={MIN_PASSWORD_LENGTH} value={values.confirmPassword} onChange={(event) => setValues((current) => ({ ...current, confirmPassword: event.target.value }))} />
              </label>
              {error && <div className="form-error" role="alert">{error}</div>}
              <button className="button admin-login-submit" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Saving…' : 'Save new password'}
              </button>
            </form>
          </>
        )}
      </section>
    </main>
  );
}
