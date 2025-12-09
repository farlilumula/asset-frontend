import { useState } from "react";
import "/src/style/Login.css";
import { Mail, Lock } from "lucide-react";
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
    const [form, setForm] = useState({ username: '', password: '' });
    const { loginUser } = useAuth();
    const navigate = useNavigate();
    const [rememberMe, setRememberMe] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await loginUser(form);
            navigate('/dashboard');
        } catch {
            alert('Login gagal');
        }
    };

    return (
        <div className="login-container">
            <div className="floating-box">
                <div className="square" style={{ "--i": 0 }}></div>
                <div className="square" style={{ "--i": 1 }}></div>
                <div className="square" style={{ "--i": 2 }}></div>
                <div className="square" style={{ "--i": 3 }}></div>
                <div className="square" style={{ "--i": 4 }}></div>
            </div>
            {/* Left Side - Branding */}
            <div className="left-panel">
                <div className="left-content">
                    <div className="logo">
                        <div className="logo-icon">
                            <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
                                <path d="M24 0L48 24L24 48L0 24L24 0Z" fill="white" />
                            </svg>
                        </div>
                        <span>KF Aset</span>
                    </div>

                    <h1>
                        Sistem Manajemen Aset<br />
                        Kimia Farma Apotek
                    </h1>
                    <p className="description">
                        Kelola aset perusahaan dengan lebih efisien melalui pemantauan,
                        perawatan, dan pelaporan yang terintegrasi
                    </p>

                    <div className="testimonial">
                        <p>
                            “Sistem ini menghadirkan perubahan besar dalam pengelolaan aset,
                            lebih mudah, lebih efisien, dan lebih terpercaya”
                        </p>
                        <small>- PT Kimia Farma</small>
                    </div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="right-panel">
                <div className="form-wrapper">
                    <div className="welcome-text">
                        <h2>Selamat Datang Kembali</h2>
                        <p>
                            Silakan masuk untuk mengakses dashboard dan fitur manajemen aset.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label>Alamat Email *</label>
                            <div className="input-wrapper">
                                <Mail className="icon" size={20} />
                                <input
                                    type="text"
                                    value={form.username}
                                    onChange={(e) => setForm({...form, username: e.target.value})}
                                    required
                                    placeholder="user@kimiafarma.com"
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <label>Kata Sandi *</label>
                            <div className="input-wrapper">
                                <Lock className="icon" size={20} />
                                <input
                                    type="password"
                                    value={form.password}
                                    onChange={(e) => setForm({...form, password: e.target.value})}
                                    required
                                    placeholder="Masukkan kata sandi"
                                />
                            </div>
                        </div>

                        <div className="options">
                            <label className="checkbox-label">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                />
                                <span>Ingat saya</span>
                            </label>
                            <a href="#">Lupa kata sandi?</a>
                        </div>

                        <button type="submit" className="login-btn">
                            Masuk
                        </button>

                        <div className="admin-link">
                            Tidak memiliki akun? <a href="#">Hubungi Administrator</a>
                        </div>

                        <footer className="footer">
                            © 2025 PT Kimia Farma. Hak cipta dilindungi.
                        </footer>
                    </form>
                </div>
            </div>
        </div>
    );
}