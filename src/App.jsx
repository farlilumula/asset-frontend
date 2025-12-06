import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useUIStore } from './store/uiStore'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard.jsx'
import Products from './pages/Products.jsx'
import MasterData from './pages/MasterData/MasterData.jsx'
import Login from './pages/login/Login.jsx'

function App() {
    const { darkMode } = useUIStore()

    // Apply dark mode class to html element
    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
    }, [darkMode])

    return (
        <Router>
            <Layout>
                <Routes>
                    <Route path="/" element={<Navigate to="/Login" replace />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/master-data" element={<MasterData />} />
                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
            </Layout>
        </Router>
    )
}

export default App