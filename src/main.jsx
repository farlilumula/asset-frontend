import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './style/global.css'
import './style/sidebar.css'
import './style/header.css'
import './style/dashboard.css'
import './style/Login.css'
import Login from "./pages/login/Login.jsx";
import App from "./App.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
