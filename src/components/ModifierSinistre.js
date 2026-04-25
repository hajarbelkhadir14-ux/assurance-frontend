import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { FaSave, FaTimes, FaCar, FaMapMarkerAlt, FaCalendarAlt, FaClock, FaAlignLeft } from 'react-icons/fa';

const ModifierSinistre = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        type_accident: '',
        ville: '',
        date_accident: '',
        heure_accident: '',
        description: ''
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSinistre = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await api.get(`/sinistres/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setFormData(response.data);
                setLoading(false);
            } catch (error) {
                console.error("Erreur lors de la récupération :", error);
                alert("Impossible de charger les données du sinistre.");
                navigate('/client/dashboard');
            }
        };
        fetchSinistre();
    }, [id, navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            await api.put(`/sinistres/${id}`, formData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert("✅ Modifications enregistrées !");
            navigate('/client/dashboard');
        } catch (error) {
            console.error("Erreur mise à jour :", error);
            alert("Erreur lors de l'enregistrement.");
        }
    };

    if (loading) return <div style={loadingContainer}>Un instant, nous récupérons votre dossier...</div>;

    return (
        <div style={pageWrapper}>
            <div style={mainCard}>
                <div style={topBar}>
                    <h2 style={titleText}>Modifier la Déclaration <span style={idBadge}>#{id}</span></h2>
                    <p style={subtitleText}>Ajustez les détails de votre dossier ci-dessous</p>
                </div>

                <form onSubmit={handleSubmit} style={formStyle}>
                    {/* TYPE D'ACCIDENT */}
                    <div style={fieldRow}>
                        <label style={labelHeader}><FaCar style={iconStyle}/> Nature du sinistre</label>
                        <select 
                            name="type_accident" 
                            value={formData.type_accident} 
                            onChange={handleChange} 
                            style={inputField}
                        >
                            <option value="Accident automobile">Accident automobile</option>
                            <option value="Vol">Vol</option>
                            <option value="Incendie">Incendie</option>
                            <option value="Dégât des eaux">Dégât des eaux</option>
                            <option value="Autre">Autre</option>
                        </select>
                    </div>

                    {/* VILLE */}
                    <div style={fieldRow}>
                        <label style={labelHeader}><FaMapMarkerAlt style={iconStyle}/> Lieu de l'incident</label>
                        <input 
                            type="text" 
                            name="ville" 
                            value={formData.ville} 
                            onChange={handleChange} 
                            style={inputField}
                            placeholder="Ex: Safi, Casablanca..."
                        />
                    </div>

                    {/* DATE & HEURE */}
                    <div style={flexRow}>
                        <div style={{ flex: 1 }}>
                            <label style={labelHeader}><FaCalendarAlt style={iconStyle}/> Date</label>
                            <input 
                                type="date" 
                                name="date_accident" 
                                value={formData.date_accident} 
                                onChange={handleChange} 
                                style={inputField}
                            />
                        </div>
                        <div style={{ flex: 1 }}>
                            <label style={labelHeader}><FaClock style={iconStyle}/> Heure</label>
                            <input 
                                type="time" 
                                name="heure_accident" 
                                value={formData.heure_accident || ""} 
                                onChange={handleChange} 
                                style={inputField}
                            />
                        </div>
                    </div>

                    {/* DESCRIPTION */}
                    <div style={fieldRow}>
                        <label style={labelHeader}><FaAlignLeft style={iconStyle}/> Description des faits</label>
                        <textarea 
                            name="description" 
                            rows="4" 
                            value={formData.description} 
                            onChange={handleChange} 
                            style={{ ...inputField, resize: 'none' }}
                        ></textarea>
                    </div>

                    {/* BOUTONS */}
                    <div style={footerActions}>
                        <button type="button" onClick={() => navigate('/client/dashboard')} style={secondaryBtn}>
                            <FaTimes /> Annuler
                        </button>
                        <button type="submit" style={primaryBtn}>
                            <FaSave /> Enregistrer les changements
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// --- STYLES HARMONISÉS ---
const pageWrapper = { padding: '60px 20px', backgroundColor: '#f0f4f8', minHeight: '100vh', display: 'flex', justifyContent: 'center', fontFamily: "'Inter', sans-serif" };
const mainCard = { backgroundColor: '#ffffff', padding: '0', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', width: '100%', maxWidth: '650px', overflow: 'hidden' };
const topBar = { padding: '30px', backgroundColor: '#0056A6', color: '#fff' };
const titleText = { margin: 0, fontSize: '24px', fontWeight: '700' };
const idBadge = { backgroundColor: 'rgba(255,255,255,0.2)', padding: '2px 8px', borderRadius: '6px', fontSize: '18px' };
const subtitleText = { margin: '8px 0 0 0', opacity: 0.8, fontSize: '14px' };
const formStyle = { padding: '30px' };
const fieldRow = { marginBottom: '20px' };
const flexRow = { display: 'flex', gap: '15px', marginBottom: '20px' };
const labelHeader = { display: 'flex', alignItems: 'center', marginBottom: '8px', color: '#334e68', fontWeight: '600', fontSize: '14px' };
const iconStyle = { marginRight: '8px', color: '#0056A6' };
const inputField = { width: '100%', padding: '12px 15px', borderRadius: '8px', border: '1px solid #d1d9e6', fontSize: '15px', backgroundColor: '#f9fbff', boxSizing: 'border-box' };
const footerActions = { display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '30px', borderTop: '1px solid #eee', paddingTop: '20px' };
const primaryBtn = { display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px', borderRadius: '8px', border: 'none', backgroundColor: '#0056A6', color: '#fff', cursor: 'pointer', fontWeight: '600', fontSize: '15px', transition: '0.2s' };
const secondaryBtn = { display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px', borderRadius: '8px', border: '1px solid #d1d9e6', backgroundColor: '#fff', color: '#627d98', cursor: 'pointer', fontWeight: '600', fontSize: '15px' };
const loadingContainer = { height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#627d98', fontWeight: '500' };

export default ModifierSinistre;