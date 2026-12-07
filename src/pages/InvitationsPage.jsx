import { MailPlus, X } from 'lucide-react';
import { useDispatch } from 'react-redux';
import ActionMenu from '../components/common/ActionMenu';
import ManagementDialog from '../components/common/ManagementDialog';
import ManagementList from '../components/common/ManagementList';
import { useGetInvitationsQuery } from '../services/adminApi';
import { managementRequests } from '../services/apiRequests';
import { openModal } from '../store/modalSlice';
import { formatLastSignIn, roleLabels } from '../utils/users';

const scope = 'invitations';
const actions = {
  invite: {
    title: 'Create an invitation',
    label: 'Create invitation',
    describe: () => 'The invitation assigns a role when this email signs up in the Hub.',
    success: 'Invitation saved.',
    fields: () => (
      <>
        <label>Work email<input autoFocus name="email" type="email" maxLength={254} required /></label>
        <label>Role<select name="role" defaultValue="agent">
          {Object.entries(roleLabels).map(([role, label]) => <option key={role} value={role}>{label}</option>)}
        </select></label>
        <label>Note <textarea name="note" maxLength={500} rows={3} /></label>
      </>
    ),
    request: (_target, form) => ({
      url: managementRequests.invitations, method: 'POST',
      data: { email: form.get('email').trim().toLowerCase(), role: form.get('role'), note: form.get('note').trim() },
    }),
  },
  revoke: {
    title: 'Revoke invitation?',
    label: 'Revoke invitation',
    danger: true,
    describe: ({ email }) => 'This removes the role reserved for ' + email + '.',
    success: 'Invitation revoked.',
    request: ({ email }) => ({ url: managementRequests.invitation(email), method: 'DELETE' }),
  },
};

export default function InvitationsPage() {
  const dispatch = useDispatch();
  const query = useGetInvitationsQuery();
  const open = (action, email) => dispatch(openModal({ scope, action, email }));

  return (
    <>
      <ManagementList title="Invitations" description="Assign account roles before team members sign up." label="invitations" query={query}
        primaryAction={<button className="primary" type="button" onClick={() => open('invite')}><MailPlus size={17} /> Invite user</button>}>
        {({ items }) => items.length ? (
          <div className="table-scroll" role="region" aria-label="Invitation list" tabIndex={0}>
            <table>
              <thead><tr><th>Email</th><th>Role</th><th>Status</th><th>Created</th><th className="actions-column">Actions</th></tr></thead>
              <tbody>{items.map((item) => (
                <tr key={item.email}>
                  <th scope="row"><strong>{item.email}</strong>{item.note && <p className="muted">{item.note}</p>}</th>
                  <td>{roleLabels[item.role]}</td>
                  <td>{item.revokedAt ? 'Revoked' : item.acceptedAt ? 'Accepted' : 'Pending'}</td>
                  <td>{formatLastSignIn(item.createdAt)}</td>
                  <td className="actions-column">{!item.revokedAt && !item.acceptedAt && (
                    <ActionMenu label={'Actions for ' + item.email}>{(close) => (
                      <button type="button" className="danger-text" onClick={() => { close(); open('revoke', item.email); }}>
                        <X size={16} /> Revoke invitation
                      </button>
                    )}</ActionMenu>
                  )}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        ) : <p className="request-state">No invitations yet.</p>}
      </ManagementList>
      <ManagementDialog scope={scope} tag="Invitations" actions={actions} />
    </>
  );
}
