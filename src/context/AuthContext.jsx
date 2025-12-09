import { createContext, useContext, useState, useEffect } from 'react';
import { login, logout } from '../api/authApi';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('access_token');
        if (token) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setUser({ token });
        }
        setLoading(false);
    }, []);

    const loginUser = async (credentials) => {
        const data = await login(credentials);
        setUser({ token: localStorage.getItem('access_token') });
        return data;
    };

    const logoutUser = () => {
        logout();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loginUser, logoutUser, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);