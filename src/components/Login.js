import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        login: '', 
        password: ''
    });
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
        // Call API
        const response = await api.post('/login', formData);

        const { user, token } = response.data;

        // Normalize role ONCE
        const role = user.role.toLowerCase().trim();

        // Save session cleanly
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('role', role);

        // Redirect based on role
        if (role === 'admin') {
            navigate('/admin/dashboard');
        } 
        else if (role === 'employe') {
            navigate('/employe/dashboard');
        } 
        else if (role === 'expert') {
            navigate('/expert/dashboard');
        } 
        else if (role === 'client') {
            navigate('/client/dashboard');
        } 
        else {
            navigate('/');
        }

    } catch (err) {
        console.error("Erreur Login:", err);

        if (err.response && err.response.status === 401) {
            setError("Identifiants incorrects (N° Police / ID ou mot de passe).");
        } else {
            setError("Erreur de connexion au serveur. Vérifiez votre connexion.");
        }
    } finally {
        setIsLoading(false);
    }
};

    return (
        <div style={pageContainer}>
            <div style={loginCard}>
                <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                    <h2 style={{ color: '#0056A6', margin: 0, fontSize: '24px' }}>Connexion</h2>
                    <p style={{ color: '#666', fontSize: '14px', marginTop: '5px' }}>Accédez à votre espace sécurisé</p>
                    
                    {error && (
                        <div style={errorAlert}>
                            {error}
                        </div>
                    )}
                </div>

                <form onSubmit={handleSubmit}>
                    <div style={inputGroup}>
                        <label style={labelStyle}>Identifiant / N° de Police</label>
                        <input 
                            type="text"
                            name="login" 
                            style={inputStyle} 
                            placeholder="Ex: POL-123, ADM-001"
                            onChange={handleChange}
                            value={formData.login}
                            required
                        />
                    </div>

                    <div style={inputGroup}>
                        <label style={labelStyle}>Mot de passe</label>
                        <input 
                            type="password" 
                            name="password" 
                            style={inputStyle} 
                            placeholder="••••••••"
                            onChange={handleChange}
                            value={formData.password}
                            required
                        />
                    </div>

                    <div style={footerLinks}>
                        <label style={{ cursor: 'pointer' }}>
                            <input type="checkbox" style={{ marginRight: '5px' }} /> Se souvenir
                        </label>
                        <Link to="/forgot-password" style={linkAction}>Mot de passe oublié ?</Link>
                    </div>

                    <button 
                        type="submit" 
                        style={isLoading ? btnDisabled : btnPrimary} 
                        disabled={isLoading}
                    >
                        {isLoading ? 'Vérification...' : 'Se connecter'}
                    </button>
                </form>

                <div style={registerPrompt}>
                    <span style={{ color: '#777' }}>Nouveau client ? </span>
                    <Link to="/register" style={linkBold}>Créer un compte</Link>
                </div>
            </div>
        </div>
    );
};

// --- STYLES ---
const pageContainer = { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#F1F5F9', padding: '20px' };
const loginCard = { backgroundColor: '#fff', padding: '40px', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', width: '100%', maxWidth: '400px' };
const errorAlert = { backgroundColor: '#FEE2E2', color: '#B91C1C', padding: '12px', borderRadius: '8px', fontSize: '13px', marginTop: '15px', border: '1px solid #FCA5A5' };
const inputGroup = { marginBottom: '20px' };
const labelStyle = { display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600', color: '#334155' };
const inputStyle = { width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', boxSizing: 'border-box', outline: 'none' };
const footerLinks = { display: 'flex', justifyContent: 'space-between', marginBottom: '25px', fontSize: '13px', color: '#64748B' };
const linkAction = { color: '#0056A6', textDecoration: 'none' };
const btnPrimary = { width: '100%', padding: '14px', backgroundColor: '#0056A6', color: '#fff', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'pointer', fontSize: '16px' };
const btnDisabled = { ...btnPrimary, backgroundColor: '#94A3B8', cursor: 'not-allowed' };
const registerPrompt = { marginTop: '25px', textAlign: 'center', fontSize: '14px', borderTop: '1px solid #F1F5F9', paddingTop: '20px' };
const linkBold = { color: '#0056A6', fontWeight: '700', textDecoration: 'none' };

export default Login;