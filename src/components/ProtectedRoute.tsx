
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/auth.store'

export default function ProtectedRoute(){
  const { user, isLoading } = useAuth();
  const location = useLocation();
  if (isLoading) return <p>Загрузка...</p>;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return <Outlet/>;
}
