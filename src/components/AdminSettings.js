import React, { useState } from 'react';
import { FaUser, FaLock, FaCogs, FaSave, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import api from '../api/axios';

const AdminSettings = () => {
    const [activeTab, setActiveTab] = useState('profile');
    const [message, setMessage] = useState({ type: '', text: '' });
    const [loading, setLoading] = useState(false);

    // État pour les données (Nom/Email récupérés de ton interface)
    const [profileData, setProfileData] = useState({
        name: 'fizazi abdsallam', 
        email: 'admin@pma.com',
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const handleUpdatePassword = async (e) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });

        // 1. Vérification locale des mots de passe
        if (profileData.newPassword !== profileData.confirmPassword) {
            setMessage({ type: 'error', text: 'Les nouveaux mots de passe ne correspondent pas.' });
            return;
        }

        if (profileData.newPassword.length < 8) {
            setMessage({ type: 'error', text: 'Le nouveau mot de passe doit faire au moins 8 caractères.' });
            return;
        }

        setLoading(true);
        try {
            // 2. Envoi à Laravel avec les clés SNAKE_CASE exactes
            await api.put('/admin/update-password', {
                current_password: profileData.currentPassword,
                new_password: profileData.newPassword,
                new_password_confirmation: profileData.confirmPassword
            });

            setMessage({ type: 'success', text: 'Mot de passe mis à jour avec succès !' });
            
            // 3. Réinitialiser uniquement les champs de mot de passe
            setProfileData({ ...profileData, currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (err) {
            // Récupération de l'erreur 422 de Laravel
            const errorMsg = err.response?.data?.message || 'Erreur lors de la mise à jour.';
            setMessage({ type: 'error', text: errorMsg });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={pageContainer}>
            <header style={header}>
                <h1 style={titleStyle}>Paramètres du Système</h1>
                <p style={subTitle}>Gérez votre compte et les configurations de la plateforme</p>
            </header>
            
            <div style={settingsCard}>
                {/* --- Sidebar des Onglets --- */}
                <div style={tabsSidebar}>
                    <TabItem 
                        active={activeTab === 'profile'} 
                        onClick={() => setActiveTab('profile')}
                        icon={<FaUser />} label="Mon Profil" 
                    />
                    <TabItem 
                        active={activeTab === 'security'} 
                        onClick={() => setActiveTab('security')}
                        icon={<FaLock />} label="Sécurité" 
                    />
                    <TabItem 
                        active={activeTab === 'system'} 
                        onClick={() => setActiveTab('system')}
                        icon={<FaCogs />} label="Configuration" 
                    />
                </div>

                {/* --- Contenu de l'Onglet --- */}
                <div style={tabContent}>
                    {/* MESSAGE DE NOTIFICATION */}
                    {message.text && (
                        <div style={{
                            ...alertBox, 
                            backgroundColor: message.type === 'error' ? '#FEF2F2' : '#F0FDF4',
                            color: message.type === 'error' ? '#991B1B' : '#166534',
                            border: `1px solid ${message.type === 'error' ? '#FCA5A5' : '#86EFAC'}`
                        }}>
                            {message.type === 'error' ? <FaExclamationCircle /> : <FaCheckCircle />}
                            {message.text}
                        </div>
                    )}

                    {/* ONGLET : PROFIL */}
                    {activeTab === 'profile' && (
                        <div className="fade-in">
                            <h3 style={sectionTitle}>Informations Personnelles</h3>
                            <div style={inputGroup}>
                                <label style={labelStyle}>Nom complet</label>
                                <input style={inputStyleReadOnly} type="text" value={profileData.name} readOnly />
                            </div>
                            <div style={inputGroup}>
                                <label style={labelStyle}>Email Professionnel</label>
                                <input style={inputStyleReadOnly} type="email" value={profileData.email} readOnly />
                            </div>
                            <div style={infoNote}>
                                Ces informations sont gérées par le super-administrateur.
                            </div>
                        </div>
                    )}

                    {/* ONGLET : SÉCURITÉ (MOT DE PASSE) */}
                    {activeTab === 'security' && (
                        <form onSubmit={handleUpdatePassword} className="fade-in">
                            <h3 style={sectionTitle}>Modifier le mot de passe</h3>
                            
                            <div style={inputGroup}>
                                <label style={labelStyle}>Mot de passe actuel</label>
                                <input 
                                    style={inputStyle} 
                                    type="password" 
                                    required 
                                    placeholder="••••••••"
                                    value={profileData.currentPassword}
                                    onChange={(e) => setProfileData({...profileData, currentPassword: e.target.value})}
                                />
                            </div>

                            <div style={inputGroup}>
                                <label style={labelStyle}>Nouveau mot de passe</label>
                                <input 
                                    style={inputStyle} 
                                    type="password" 
                                    required 
                                    placeholder="Min. 8 caractères"
                                    value={profileData.newPassword}
                                    onChange={(e) => setProfileData({...profileData, newPassword: e.target.value})}
                                />
                            </div>

                            <div style={inputGroup}>
                                <label style={labelStyle}>Confirmer le mot de passe</label>
                                <input 
                                    style={inputStyle} 
                                    type="password" 
                                    required 
                                    placeholder="Réécrire le nouveau mot de passe"
                                    value={profileData.confirmPassword}
                                    onChange={(e) => setProfileData({...profileData, confirmPassword: e.target.value})}
                                />
                            </div>

                            <button style={saveBtn} type="submit" disabled={loading}>
                                <FaSave /> {loading ? 'Mise à jour...' : 'Enregistrer les modifications'}
                            </button>
                        </form>
                    )}

                    {/* ONGLET : SYSTÈME */}
                    {activeTab === 'system' && (
                        <div className="fade-in">
                            <h3 style={sectionTitle}>Configuration Agence</h3>
                            <div style={inputGroup}>
                                <label style={labelStyle}>Nom de l'agence (Branding)</label>
                                <input style={inputStyle} type="text" defaultValue="Assurance Alfizazi" />
                            </div>
                            <div style={inputGroup}>
                                <label style={labelStyle}>État du système</label>
                                <div style={statusBadge}>● Serveur Opérationnel</div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// --- SOUS-COMPOSANTS ---
const TabItem = ({ active, onClick, icon, label }) => (
    <div onClick={onClick} style={{
        padding: '14px 18px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        backgroundColor: active ? '#0056A6' : 'transparent',
        color: active ? '#FFFFFF' : '#64748B',
        fontWeight: '600',
        borderRadius: '10px',
        transition: 'all 0.3s ease',
        boxShadow: active ? '0 4px 12px rgba(0, 86, 166, 0.2)' : 'none'
    }}>
        {icon} {label}
    </div>
);

// --- STYLES (ALIGNÉS SUR TON DESIGN FIGMA) ---
const pageContainer = { padding: '40px', backgroundColor: '#F8FAFC', minHeight: '100vh' };
const header = { marginBottom: '30px' };
const titleStyle = { fontSize: '26px', fontWeight: '800', color: '#1E293B', margin: 0 };
const subTitle = { color: '#64748B', fontSize: '14px', marginTop: '5px' };

const settingsCard = { 
    display: 'grid', 
    gridTemplateColumns: '260px 1fr', 
    backgroundColor: 'white', 
    borderRadius: '20px', 
    boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)', 
    overflow: 'hidden',
    minHeight: '550px' 
};

const tabsSidebar = { 
    padding: '30px 20px', 
    borderRight: '1px solid #F1F5F9', 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '8px',
    backgroundColor: '#FBFCFD' 
};

const tabContent = { padding: '50px' };
const sectionTitle = { fontSize: '18px', fontWeight: '700', color: '#1E293B', marginBottom: '25px' };
const inputGroup = { marginBottom: '22px', display: 'flex', flexDirection: 'column', gap: '8px' };
const labelStyle = { fontSize: '13px', fontWeight: '600', color: '#64748B' };
const inputStyle = { padding: '12px 15px', borderRadius: '10px', border: '1px solid #E2E8F0', fontSize: '14px', outline: 'none', transition: 'border 0.2s' };
const inputStyleReadOnly = { ...inputStyle, backgroundColor: '#F8FAFC', color: '#94A3B8', cursor: 'not-allowed' };

const saveBtn = { 
    backgroundColor: '#0056A6', color: 'white', border: 'none', padding: '14px 25px', 
    borderRadius: '10px', cursor: 'pointer', display: 'flex', alignItems: 'center', 
    gap: '10px', fontWeight: '700', marginTop: '10px', transition: '0.2s' 
};

const alertBox = { padding: '15px', borderRadius: '10px', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px' };
const infoNote = { fontSize: '12px', color: '#94A3B8', marginTop: '10px', fontStyle: 'italic' };
const statusBadge = { color: '#10B981', fontWeight: '700', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '5px' };

export default AdminSettings;