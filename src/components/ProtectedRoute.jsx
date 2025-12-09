import { Navigate } from 'react-router-dom';
import { useAuth } from '/src/api/authApi.js';

const ProtectedRoute = ({ children }) => {
    const { isAuthenticated } = useAuth();

    return isAuthenticated ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;