import { Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { useId, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';
import Brand from '../components/common/Brand';
import LoadingState, { Spinner } from '../components/common/LoadingState';
import RequestState from '../components/common/RequestState';
import { protectedPaths, routes } from '../routes';
import { checkSession, signIn } from '../store/authSlice';

export default function SignInPage() {
  const { status, pending, error } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const location = useLocation();
  const passwordId = useId();
  const [showPassword, setShowPassword] = useState(false);

  if (status === 'authenticated') {
    const from = location.state?.from;
    return <Navigate to={protectedPaths.includes(from?.pathname) ? from : routes.overview} replace />;
  }

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    void dispatch(signIn(form.get('email'), form.get('password')));
  }

  return (
    <main className="sign-in">
      <div className="sign-in-wrap">
        <Brand />
        <section className="panel sign-in-panel">
          <div className="icon-tile"><ShieldCheck size={24} aria-hidden="true" /></div>
          <h1>Admin sign-in</h1>
          <p className="muted">Sign in with your SpaceMatch administrator account.</p>
          {status === 'checking' && <LoadingState label="Checking your session…" />}
          {status === 'unavailable' && (
            pending ? <LoadingState label="Checking your session…" /> : (
              <RequestState error={{ message: error }} onRetry={() => dispatch(checkSession())} />
            )
          )}
          {(status === 'signedOut' || status === 'denied') && (
            <form className="sign-in-form" onSubmit={submit}>
              {status === 'denied' && (
                <p className="account-switch">This workspace requires an active administrator account. Enter your administrator credentials below.</p>
              )}
              <label>Work email<input name="email" type="email" autoComplete="username" readOnly={Boolean(pending)} required /></label>
              <div className="password-field">
                <label htmlFor={passwordId}>Password</label>
                <div className="password-input">
                  <input id={passwordId} name="password" type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password" readOnly={Boolean(pending)} required />
                  <button type="button" aria-controls={passwordId}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    title={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((visible) => !visible)}>
                    {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                  </button>
                </div>
              </div>
              {error && <p className="error" role="alert">{error}</p>}
              <button className="primary" type="submit" disabled={pending}>
                {pending && <Spinner />}
                {pending ? 'Signing in…' : 'Sign in'}
              </button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}
