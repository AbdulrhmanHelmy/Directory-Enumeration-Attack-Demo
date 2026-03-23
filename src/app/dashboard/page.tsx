import DashboardPage from '../../components/DashboardPage';
import { ProtectedRoute } from '../../components/ProtectedRoute';

export default function Page() {
  return (
    <ProtectedRoute requireLogin={true}>
      <DashboardPage />
    </ProtectedRoute>
  );
}
