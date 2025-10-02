
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/auth.store'

export default function AdminRoute(){
  const { user, isLoading } = useAuth();
  const location = useLocation();
  if (isLoading) return <p>Загрузка...</p>;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (user.role !== 'admin') return <Navigate to="/" replace />;
  return <Outlet/>;
}
