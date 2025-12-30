import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  
  // Check token existence directly as primary auth check
  const token = localStorage.getItem('token');

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  // Redirect if no token (unauthenticated)
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Always return children when authenticated (token exists)
  return <>{children}</>;
};

export default ProtectedRoute;

