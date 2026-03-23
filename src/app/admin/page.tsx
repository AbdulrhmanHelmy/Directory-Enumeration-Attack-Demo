import AdminPage from '../../components/AdminPage';
import { ProtectedRoute } from '../../components/ProtectedRoute';

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminPage />
    </ProtectedRoute>
  );
}
