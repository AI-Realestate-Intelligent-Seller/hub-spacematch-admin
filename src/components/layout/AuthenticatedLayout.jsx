import { Suspense, useEffect } from 'react';
import { CircleCheck, LogOut, X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate, NavLink, Outlet, useLocation } from 'react-router-dom';
import { groupFor, navGroups } from '../../navigation';
import { routes } from '../../routes';
import { checkSession, signOut } from '../../store/authSlice';
import { closeModal, dismissNotice } from '../../store/modalSlice';
import { initials } from '../../utils/users';
import Brand from '../common/Brand';
import LoadingState, { Spinner } from '../common/LoadingState';
import UserActionModal from '../users/UserActionModal';

export default function AuthenticatedLayout() {
  const { status, user, pending, error } = useSelector((state) => state.auth);
  const notice = useSelector((state) => state.modal.notice);
  const dispatch = useDispatch();
  const location = useLocation();
  const group = groupFor(location.pathname);

  useEffect(() => {
    if (status !== 'authenticated') return;
    const refreshSession = () => { void dispatch(checkSession()); };
    window.addEventListener('focus', refreshSession);
    return () => window.removeEventListener('focus', refreshSession);
  }, [dispatch, status]);

  useEffect(() => () => { dispatch(closeModal()); }, [dispatch, location.pathname]);

  if (status === 'checking') {
    return <main className="session-loading"><LoadingState label="Checking your session…" /></main>;
  }
  if (status !== 'authenticated') {
    return <Navigate to={routes.signIn} state={{ from: { pathname: location.pathname, search: location.search } }} replace />;
  }

  return (
    <div className="shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <aside className="sidebar">
        <Brand />
        <nav aria-label="Admin navigation">
          {navGroups.map((navGroup) => (
            <Link key={navGroup.label} to={navGroup.items[0].to}
              className={navGroup === group ? 'active' : undefined} aria-current={navGroup === group ? 'page' : undefined}>
              <navGroup.Icon size={18} aria-hidden="true" /> {navGroup.label}
              {navGroup.items.length > 1 && <span className="nav-count">{navGroup.items.length}</span>}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="workspace">
        <header className="topbar">
          <div className="identity">
            <span className="avatar" aria-hidden="true">{initials(user.name)}</span>
            <div><strong>{user.name}</strong><span>Administrator</span></div>
          </div>
          <button type="button" disabled={pending} onClick={() => dispatch(signOut())}>
            {pending === 'signOut' ? <Spinner /> : <LogOut size={16} aria-hidden="true" />}
            {pending === 'signOut' ? 'Signing out…' : 'Sign out'}
          </button>
        </header>
        <main id="main-content" className="content" tabIndex={-1}>
          {error && <p className="error" role="alert">{error}</p>}
          <div className="notice-region" role="status">
            {notice && <div className="notice">
              <CircleCheck size={20} aria-hidden="true" />
              <span>{notice}</span>
              <button type="button" aria-label="Dismiss notification" onClick={() => dispatch(dismissNotice())}>
                <X size={16} aria-hidden="true" />
              </button>
            </div>}
          </div>
          {group?.items.length > 1 && (
            <nav className="subtabs" aria-label={group.label + ' pages'}>
              {group.items.map(({ to, label, Icon }) => (
                <NavLink key={to} to={to}><Icon size={16} aria-hidden="true" /> {label}</NavLink>
              ))}
            </nav>
          )}
          <Suspense fallback={<LoadingState label="Loading page…" variant="table" />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
      <UserActionModal />

    </div>
  );
}
