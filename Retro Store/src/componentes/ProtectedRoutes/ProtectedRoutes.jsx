import { useAuth } from '../../context/AuthContext';
import { Navigate } from 'react-router-dom';

export const ProtectedRoutes = ({ children, rolesPermitidos = [] }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Cargando...</div>; // Mensaje de carga mientras se obtiene el estado de autenticación
    }

    if (!user) {
        return <Navigate to="/login" replace />; // Redirige a la página de inicio de sesión si no hay usuario autenticado
    }

    if (rolesPermitidos.length > 0 && !rolesPermitidos.includes(user.rol)) {
        return <Navigate to="/login" replace />; // Redirige a la página de inicio si el rol del usuario no está permitido
    }

    return children; // Renderiza los componentes hijos si el usuario está autenticado y tiene un rol permitido
}
