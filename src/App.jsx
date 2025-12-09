import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import { AuthProvider,useAuth } from './context/AuthContext.jsx';
import { useUIStore } from './store/uiStore'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard.jsx'
import Products from './pages/Products.jsx'
import MasterData from './pages/MasterData/MasterData.jsx'
import Login from './pages/login/Login.jsx'

function ProtectedRoute({ children }) {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
            </div>
        );
    }

    return user ? children : <Navigate to="/login" replace />;
}

// Main App Content (harus di dalam AuthProvider)
function AppContent() {
    const { darkMode } = useUIStore();
    const { user } = useAuth();

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    return (
        <Layout>
            <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/products" element={<Products />} />
                <Route path="/master-data" element={<MasterData />} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
        </Layout>
    );
}

function App() {
    return (
        <Router>
            <AuthProvider>
                <AppContent />
            </AuthProvider>
        </Router>
    );
}
export default App;