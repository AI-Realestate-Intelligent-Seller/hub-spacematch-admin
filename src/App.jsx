import { lazy } from 'react';
import HelpRequestsPage from './pages/HelpRequestsPage';
import TeamRosterPage from './pages/TeamRosterPage';
import AgentLoginsPage from './pages/AgentLoginsPage';
import InvitationsPage from './pages/InvitationsPage';
import FeedbackPage from './pages/FeedbackPage';
import AnnouncementsPage from './pages/AnnouncementsPage';
import AdoptionPage from './pages/AdoptionPage';
import { Route, Routes } from 'react-router-dom';
import AuthenticatedLayout from './components/layout/AuthenticatedLayout';
import NotFoundPage from './pages/NotFoundPage';
import OverviewPage from './pages/OverviewPage';
import SettingsPage from './pages/SettingsPage';
import SignInPage from './pages/SignInPage';
import UsersPage from './pages/UsersPage';
import { routes } from './routes';

const LeadDeskPage = lazy(() => import('./pages/LeadDeskPage'));
const NewLeadsPage = lazy(() => import('./pages/NewLeadsPage'));
const FormsInboxPage = lazy(() => import('./pages/FormsInboxPage'));
const CmaApprovalsPage = lazy(() => import('./pages/CmaApprovalsPage'));
const ListingsPage = lazy(() => import('./pages/ListingsPage'));
const AdOrdersPage = lazy(() => import('./pages/AdOrdersPage'));
const SellerListsPage = lazy(() => import('./pages/SellerListsPage'));
const ReelStudioPage = lazy(() => import('./pages/ReelStudioPage'));
const MailersPage = lazy(() => import('./pages/MailersPage'));
const EmailTemplatesPage = lazy(() => import('./pages/EmailTemplatesPage'));
const VendorsPage = lazy(() => import('./pages/VendorsPage'));
const CommissionBuildingsPage = lazy(() => import('./pages/CommissionBuildingsPage'));
const GrowthScorePage = lazy(() => import('./pages/GrowthScorePage'));
const NotificationsPage = lazy(() => import('./pages/NotificationsPage'));
const LearningPage = lazy(() => import('./pages/LearningPage'));

export default function App() {
  return (
    <Routes>
      <Route path={routes.signIn} element={<SignInPage />} />
      <Route element={<AuthenticatedLayout />}>
        <Route path={routes.overview} element={<OverviewPage />} />
        <Route path={routes.users} element={<UsersPage />} />
        <Route path={routes.adoption} element={<AdoptionPage />} />
        <Route path={routes.announcements} element={<AnnouncementsPage />} />
        <Route path={routes.feedback} element={<FeedbackPage />} />
        <Route path={routes.invitations} element={<InvitationsPage />} />
        <Route path={routes.logins} element={<AgentLoginsPage />} />
        <Route path={routes.team} element={<TeamRosterPage />} />
        <Route path={routes.help} element={<HelpRequestsPage />} />
        <Route path={routes.desk} element={<LeadDeskPage />} />
        <Route path={routes.newLeads} element={<NewLeadsPage />} />
        <Route path={routes.listings} element={<ListingsPage />} />
        <Route path={routes.cma} element={<CmaApprovalsPage />} />
        <Route path={routes.forms} element={<FormsInboxPage />} />
        <Route path={routes.adOrders} element={<AdOrdersPage />} />
        <Route path={routes.sellerLists} element={<SellerListsPage />} />
        <Route path={routes.reelStudio} element={<ReelStudioPage />} />
        <Route path={routes.mailers} element={<MailersPage />} />
        <Route path={routes.emailTemplates} element={<EmailTemplatesPage />} />
        <Route path={routes.vendors} element={<VendorsPage />} />
        <Route path={routes.buildings} element={<CommissionBuildingsPage />} />
        <Route path={routes.growthScore} element={<GrowthScorePage />} />
        <Route path={routes.notifications} element={<NotificationsPage />} />
        <Route path={routes.learning} element={<LearningPage />} />
        <Route path={routes.settings} element={<SettingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
