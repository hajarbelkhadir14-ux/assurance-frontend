import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { FaUser, FaLock } from 'react-icons/fa';

const MonEspaceClient = () => {
    const [activeSection, setActiveSection] = useState('profil'); 
    const [loading, setLoading] = useState(false);
    
    // 1. Initialisation sécurisée via localStorage
    const savedUser = JSON.parse(localStorage.getItem('user')) || {};

    const [userProfile, setUserProfile] = useState({
        nom: savedUser.name || savedUser.nom || '',
        num_police: savedUser.num_police || '', 
        telephone: savedUser.telephone || '',
        email: savedUser.email || '',
    });

    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    // 2. Synchronisation intelligente avec le serveur
    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const response = await api.get('/user/profile'); 
                if (response.data) {
                    const data = response.data;
                    
                    // On utilise une fonction de mise à jour pour comparer avec l'état précédent
                    setUserProfile(prev => ({
                        // On prend la donnée API, sinon la donnée localStorage (prev), sinon vide
                        nom: data.nom || data.name || prev.nom,
                        num_police: data.num_police || prev.num_police,
                        telephone: data.telephone || prev.telephone,
                        email: data.email || prev.email,
                    }));

                    // Mise à jour du localStorage pour rester synchro
                    const updatedUser = {
                        ...savedUser,
                        nom: data.nom || data.name || savedUser.nom,
                        num_police: data.num_police || savedUser.num_police,
                        telephone: data.telephone || savedUser.telephone,
                        email: data.email || savedUser.email
                    };
                    localStorage.setItem('user', JSON.stringify(updatedUser));
                }
            } catch (error) {
                console.error("Erreur chargement profil:", error);
            }
        };
        fetchUserData();
    }, []);

    const handleProfileChange = (e) => {
        setUserProfile({ ...userProfile, [e.target.name]: e.target.value });
    };

    const handlePasswordChange = (e) => {
        setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.put('/user/update-profile', userProfile);
            alert("Profil mis à jour avec succès !");
            // Sauvegarde locale après succès
            localStorage.setItem('user', JSON.stringify({...savedUser, ...userProfile}));
        } catch (error) {
            alert("Erreur lors de la mise à jour.");
        } finally {
            setLoading(false);
        }
    };

    const handleUpdatePassword = async (e) => {
        e.preventDefault();
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            alert("Les nouveaux mots de passe ne correspondent pas.");
            return;
        }
        setLoading(true);
        try {
            await api.put('/user/update-password', passwordData);
            alert("Mot de passe modifié !");
            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (error) {
            alert("Erreur : vérifiez votre mot de passe actuel.");
        } finally {
            setLoading(false);
        }
    };

    // --- LE RESTE DU RENDU (JSX) RESTE IDENTIQUE ---
    return (
        <div style={pageContainer}>
            <div style={header}>
                <h1 style={mainTitle}>Paramètres du Compte</h1>
                <p style={subtitle}>Gérez vos informations personnelles et la sécurité de votre accès.</p>
            </div>

            <div style={settingsWrapper}>
                <div style={innerSidebar}>
                    <button 
                        style={activeSection === 'profil' ? activeTab : tab} 
                        onClick={() => setActiveSection('profil')}
                    >
                        <FaUser style={icon} /> Mon Profil
                    </button>
                    <button 
                        style={activeSection === 'securite' ? activeTab : tab} 
                        onClick={() => setActiveSection('securite')}
                    >
                        <FaLock style={icon} /> Sécurité
                    </button>
                </div>

                <div style={formContent}>
                    {activeSection === 'profil' ? (
                        <form onSubmit={handleUpdateProfile}>
                            <h2 style={sectionTitle}>Informations Personnelles</h2>
                            
                            <div style={inputGroup}>
                                <label style={label}>Numéro de Police (Lecture seule)</label>
                                <input type="text" value={userProfile.num_police} style={disabledInput} readOnly />
                            </div>

                            <div style={inputGroup}>
                                <label style={label}>Nom complet</label>
                                <input 
                                    type="text" 
                                    name="nom" 
                                    value={userProfile.nom} 
                                    onChange={handleProfileChange} 
                                    style={input} 
                                />
                            </div>

                            <div style={row}>
                                <div style={col}>
                                    <label style={label}>Téléphone</label>
                                    <input 
                                        type="text" 
                                        name="telephone" 
                                        value={userProfile.telephone} 
                                        onChange={handleProfileChange} 
                                        style={input} 
                                    />
                                </div>
                                <div style={col}>
                                    <label style={label}>Email</label>
                                    <input 
                                        type="email" 
                                        name="email" 
                                        value={userProfile.email} 
                                        onChange={handleProfileChange} 
                                        style={input} 
                                    />
                                </div>
                            </div>

                            <button type="submit" disabled={loading} style={saveBtn}>
                                {loading ? "Enregistrement..." : "Enregistrer les modifications"}
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleUpdatePassword}>
                            <h2 style={sectionTitle}>Changer le mot de passe</h2>
                            
                            <div style={inputGroup}>
                                <label style={label}>Mot de passe actuel</label>
                                <input 
                                    type="password" 
                                    name="currentPassword" 
                                    value={passwordData.currentPassword} 
                                    onChange={handlePasswordChange} 
                                    style={input} 
                                    placeholder="••••••••"
                                    required
                                />
                            </div>

                            <div style={inputGroup}>
                                <label style={label}>Nouveau mot de passe</label>
                                <input 
                                    type="password" 
                                    name="newPassword" 
                                    value={passwordData.newPassword} 
                                    onChange={handlePasswordChange} 
                                    style={input} 
                                    placeholder="Min. 8 caractères"
                                    required
                                />
                            </div>

                            <div style={inputGroup}>
                                <label style={label}>Confirmer le nouveau mot de passe</label>
                                <input 
                                    type="password" 
                                    name="confirmPassword" 
                                    value={passwordData.confirmPassword} 
                                    onChange={handlePasswordChange} 
                                    style={input} 
                                    placeholder="Réécrire le nouveau mot de passe"
                                    required
                                />
                            </div>

                            <button type="submit" disabled={loading} style={saveBtn}>
                                {loading ? "Mise à jour..." : "Mettre à jour le mot de passe"}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

// Les styles restent les mêmes...
const pageContainer = { padding: '30px', maxWidth: '1100px', margin: '0 auto' };
const header = { marginBottom: '30px' };
const mainTitle = { fontSize: '26px', color: '#1E293B', fontWeight: 'bold', margin: '0 0 8px 0' };
const subtitle = { color: '#64748B', fontSize: '15px' };
const settingsWrapper = { display: 'flex', gap: '30px', backgroundColor: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', minHeight: '500px' };
const innerSidebar = { width: '250px', backgroundColor: '#F8FAFC', padding: '25px 15px', borderRight: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: '10px' };
const tab = { display: 'flex', alignItems: 'center', padding: '12px 15px', border: 'none', borderRadius: '10px', backgroundColor: 'transparent', cursor: 'pointer', color: '#64748B', fontWeight: '600', textAlign: 'left' };
const activeTab = { ...tab, backgroundColor: '#0056A6', color: 'white' };
const icon = { marginRight: '12px', fontSize: '16px' };
const formContent = { flex: 1, padding: '40px' };
const sectionTitle = { fontSize: '20px', color: '#1E293B', marginBottom: '25px', fontWeight: 'bold' };
const inputGroup = { marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '8px' };
const label = { fontSize: '14px', fontWeight: '600', color: '#475569' };
const input = { padding: '12px', borderRadius: '8px', border: '1px solid #E2E8F0', fontSize: '15px', outline: 'none' };
const disabledInput = { ...input, backgroundColor: '#F1F5F9', color: '#94A3B8', cursor: 'not-allowed' };
const row = { display: 'flex', gap: '20px', marginBottom: '20px' };
const col = { flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' };
const saveBtn = { backgroundColor: '#0056A6', color: 'white', padding: '14px 25px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };

export default MonEspaceClient;