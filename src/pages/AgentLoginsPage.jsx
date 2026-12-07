import { KeyRound } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import ActionMenu from '../components/common/ActionMenu';
import ManagementDialog from '../components/common/ManagementDialog';
import ManagementList from '../components/common/ManagementList';
import { useGetLoginsQuery } from '../services/adminApi';
import { managementRequests } from '../services/apiRequests';
import { openModal } from '../store/modalSlice';
import { formatLastSignIn } from '../utils/users';

function passwordAction(hasLogin) {
  const label = hasLogin ? 'Reset password' : 'Create password';
  return {
    title: label + '?',
    label,
    danger: hasLogin,
    describe: ({ email }) => 'Generate a new password for ' + email + '. Any existing sessions for this account will end.',
    request: ({ email }) => ({ url: managementRequests.resetLogin(email), method: 'POST' }),
    success: 'Password updated.',
    result: ({ email, password }) => ({
      title: 'Temporary password',
      description: 'Copy the password now and share it with ' + email + ' through a secure channel.',
      content: <label>Temporary password<input value={password} readOnly autoComplete="off"
        onFocus={(event) => event.currentTarget.select()} /></label>,
    }),
  };
}

const actions = { create: passwordAction(false), reset: passwordAction(true) };

export default function AgentLoginsPage() {
  const dispatch = useDispatch();
  const query = useGetLoginsQuery();
  const currentEmail = useSelector((state) => state.auth.user.email);

  return (
    <>
      <ManagementList title="Agent logins" description="Review password setup, verification, and recent sign-ins." label="agent logins" query={query}>
        {({ rows }) => rows.length ? (
          <div className="table-scroll" role="region" aria-label="Agent logins" tabIndex={0}>
            <table>
              <thead><tr><th>Team member</th><th>Password</th><th>Email</th><th>Last sign-in</th><th className="actions-column">Actions</th></tr></thead>
              <tbody>{rows.map((row) => (
                <tr key={row.email}>
                  <th scope="row"><strong>{row.name}</strong><p className="muted">{row.email}</p></th>
                  <td>{row.hasLogin ? 'Set' : 'Missing'}</td>
                  <td>{row.verified ? 'Verified' : 'Unverified'}</td>
                  <td>{formatLastSignIn(row.lastSignIn)}</td>
                  <td className="actions-column">{row.email === currentEmail ? <span className="muted">Your account</span> : (
                    <ActionMenu label={'Actions for ' + row.email}>{(close) => (
                      <button type="button" onClick={() => { close(); dispatch(openModal({ scope: 'logins', email: row.email, action: row.hasLogin ? 'reset' : 'create' })); }}>
                        <KeyRound size={16} />{row.hasLogin ? 'Reset password' : 'Create password'}
                      </button>
                    )}</ActionMenu>
                  )}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        ) : <p className="request-state">No active team accounts found.</p>}
      </ManagementList>
      <ManagementDialog scope="logins" tag={['Logins', 'Users', 'Roster']} actions={actions} />
    </>
  );
}
