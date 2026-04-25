import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios'; 

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        name: '',
        num_police: '',
        telephone: '',

        password: '',
        password_confirmation: '' 
    });
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        if (error) setError(null);
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        // Préparation des données dynamiques selon le rôle
        const dataToSend = { ...formData };
        
// Logique de nettoyage stricte selon les colonnes de la DB (CLIENT UNIQUEMENT)


        try {
            // Appel à l'API Laravel
            await api.post('/register', dataToSend); 
            alert(`Inscription réussie en tant que ${formData.role} !`);
            navigate('/login'); 
        } catch (err) {
            if (err.response && err.response.data.errors) {
                const messages = Object.values(err.response.data.errors).flat().join(' | ');
                setError(messages);
            } else {
                setError("Erreur de connexion. Vérifiez que le serveur Laravel est actif.");
            }
        }
    };

    return (
        <div style={styles.pageContainer}>
            <div style={styles.registerCard}>
                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                    <img src="/images/logo.png" alt="AutoClaim Logo" style={styles.logoStyle} />
                    <h2 style={{ color: '#0056A6', marginTop: '10px' }}>Créer un compte</h2>
                    <p style={{ color: '#666', fontSize: '14px' }}>Rejoignez la plateforme AutoClaim</p>
                    {error && <div style={styles.errorBox}>{error}</div>}
                </div>

                <form onSubmit={handleSubmit}>
                    <div style={styles.inputGroup}>
                        <label style={styles.labelStyle}>Nom complet</label>
                        <input type="text" name="name" style={styles.inputStyle} onChange={handleChange} required placeholder="Ex: Mohammed Alami" />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.labelStyle}>Numéro de Police *</label>
                        <input type="text" name="num_police" style={styles.inputStyle} onChange={handleChange} required placeholder="Ex: AU112023..." />
                    </div>


                    <div style={styles.inputGroup}>
                        <label style={styles.labelStyle}>Adresse Email</label>
                        <input type="email" name="email" style={styles.inputStyle} onChange={handleChange} required placeholder="email@exemple.com" />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.labelStyle}>Téléphone</label>
                        <input type="text" name="telephone" style={styles.inputStyle} onChange={handleChange} placeholder="06XXXXXXXX" />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.labelStyle}>Mot de passe</label>
                        <input type="password" name="password" style={styles.inputStyle} onChange={handleChange} required />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.labelStyle}>Confirmer le mot de passe</label>
                        <input type="password" name="password_confirmation" style={styles.inputStyle} onChange={handleChange} required />
                    </div>

                    <button type="submit" style={styles.btnPrimary}>S'inscrire</button>
                </form>

                <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '14px' }}>
                    <span style={{ color: '#777' }}>Déjà un compte ? </span>
                    <Link to="/login" style={{ color: '#0056A6', fontWeight: 'bold', textDecoration: 'none' }}>Se connecter</Link>
                </div>
            </div>
        </div>
    );
};

const styles = {
    pageContainer: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#F0F2F5', padding: '40px 20px' },
    registerCard: { backgroundColor: '#fff', padding: '35px', borderRadius: '12px', boxShadow: '0 8px 30px rgba(0,0,0,0.1)', width: '100%', maxWidth: '480px' },
    logoStyle: { height: '50px', marginBottom: '10px' },
    inputGroup: { marginBottom: '15px' },
    labelStyle: { display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '600', color: '#444' },
    inputStyle: { width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ced4da', boxSizing: 'border-box' },
    btnPrimary: { width: '100%', padding: '12px', backgroundColor: '#0056A6', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px', marginTop: '10px' },
    errorBox: { color: '#721c24', backgroundColor: '#f8d7da', padding: '10px', borderRadius: '8px', fontSize: '12px', marginBottom: '15px' }
};

export default Register;