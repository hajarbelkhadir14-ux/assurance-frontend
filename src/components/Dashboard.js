import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [stats, setStats] = useState({ total: 0, actifs: 0, approuves: 0 });
    const [recents, setRecents] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchDashboardData = async () => {
        try {
            const user = JSON.parse(localStorage.getItem('user'));
            const token = localStorage.getItem('token');

            if (user && user.id) {
                const response = await api.get(`/dashboard-stats?user_id=${user.id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                
                if (response.data) {
                    // --- NORMALISATION DES STATS ---
                    // Si l'API renvoie une liste, on recalcule proprement pour éviter les erreurs d'affichage
                    const dataRecents = response.data.recents || [];
                    
                    // On privilégie les stats du serveur, mais on ajoute une sécurité de calcul local
                    const calculatedStats = {
                        total: response.data.stats?.total || dataRecents.length,
                        // On compte 'valide' sans se soucier de la casse
                        approuves: dataRecents.filter(s => s.statut?.toLowerCase() === 'valide').length,
                        // On compte les dossiers en attente ou en cours
                        actifs: dataRecents.filter(s => 
                            ['en attente', 'en cours'].includes(s.statut?.toLowerCase())
                        ).length
                    };

                    setStats(calculatedStats);
                    setRecents(dataRecents);
                }
            }
        } catch (error) {
            console.error("Erreur de récupération :", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Êtes-vous sûr de vouloir supprimer ce sinistre ?")) {
            try {
                const token = localStorage.getItem('token');
                await api.delete(`/sinistres/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                fetchDashboardData();
                alert("Sinistre supprimé avec succès");
            } catch (error) {
                console.error("Erreur lors de la suppression:", error);
                alert("Erreur lors de la suppression");
            }
        }
    };

    if (loading) return <div style={loadingStyle}>Chargement du tableau de bord...</div>;

    return (
        <div style={containerStyle}>
            <div style={headerSection}>
                <h1 style={mainTitle}>Tableau de bord</h1>
                <p style={subTitle}>Bienvenue sur votre espace personnel</p>
            </div>

            {/* --- GRILLE DE STATISTIQUES --- */}
            <div style={statsGrid}>
                <div style={statCard}>
                    <div style={statHeader}>
                        <span style={statLabel}>Sinistres actifs</span>
                        <div style={{color: '#0056A6'}}>ⓘ</div>
                    </div>
                    <h2 style={statValue}>{stats.actifs}</h2>
                    <p style={statSubText}>En cours de traitement</p>
                </div>

                <div style={statCard}>
                    <div style={statHeader}>
                        <span style={statLabel}>Total sinistres</span>
                        <div style={{color: '#0056A6'}}>📄</div>
                    </div>
                    <h2 style={statValue}>{stats.total}</h2>
                    <p style={statSubText}>Historique complet</p>
                </div>

                <div style={statCard}>
                    <div style={statHeader}>
                        <span style={statLabel}>Approuvés</span>
                        <div style={{color: '#16A34A'}}>✓</div>
                    </div>
                    {/* Affichera désormais 2 si deux dossiers sont 'valide' */}
                    <h2 style={statValue}>{stats.approuves}</h2>
                    <p style={statSubText}>Dossiers validés</p>
                </div>

                <div style={statCard}>
                    <div style={statHeader}>
                        <span style={statLabel}>Temps moyen</span>
                        <div style={{color: '#EA580C'}}>🕒</div>
                    </div>
                    <h2 style={statValue}>7j</h2>
                    <p style={statSubText}>Moyenne de traitement</p>
                </div>
            </div>

            {/* --- LISTE DES SINISTRES --- */}
            <div style={recentContainerStyle}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1E293B' }}>Sinistres récents</h2>
                    <Link to="/client/mes-sinistres" style={{ color: '#0056A6', textDecoration: 'none', fontWeight: '600' }}>Voir tout</Link>
                </div>

                {recents.length > 0 ? (
                    <div style={tableWrapperStyle}>
                        <table style={tableStyle}>
                            <thead>
                                <tr style={headerRowStyle}>
                                    <th style={thStyle}>Type</th>
                                    <th style={thStyle}>Ville</th>
                                    <th style={thStyle}>Date</th>
                                    <th style={thStyle}>Statut</th>
                                    <th style={thStyle}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recents.map((item) => (
                                    <tr key={item.id} style={rowStyle}>
                                        <td style={tdStyle}><strong>{item.type_accident}</strong></td>
                                        <td style={tdStyle}>{item.ville}</td>
                                        <td style={tdStyle}>{new Date(item.date_accident).toLocaleDateString('fr-FR')}</td>
                                        <td style={tdStyle}>
                                            <span style={getStatusBadgeStyle(item.statut)}>
                                                {item.statut}
                                            </span>
                                        </td>
                                        <td style={tdStyle}>
                                            <div style={{ display: 'flex', gap: '12px' }}>
                                                <Link to={`/client/modifier-sinistre/${item.id}`} style={editBtnStyle} title="Modifier">
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
                                                </Link>
                                                <button onClick={() => handleDelete(item.id)} style={deleteBtnStyle} title="Supprimer">
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p style={{ textAlign: 'center', color: '#94A3B8', padding: '40px' }}>Aucun sinistre enregistré.</p>
                )}
            </div>
        </div>
    );
};

// --- STYLES ---
const getStatusBadgeStyle = (statut) => {
    const s = statut?.toLowerCase();
    let bg = '#FEF3C7'; let color = '#D97706'; // Default (En attente/En cours)

    if (s === 'valide' || s === 'termine') {
        bg = '#DCFCE7'; color = '#16A34A';
    } else if (s === 'rejete') {
        bg = '#FEE2E2'; color = '#EF4444';
    }

    return {
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '600',
        backgroundColor: bg,
        color: color,
        textTransform: 'capitalize'
    };
};

const containerStyle = { padding: '30px', backgroundColor: '#F8FAFC', minHeight: '100vh' };
const headerSection = { marginBottom: '30px' };
const mainTitle = { fontSize: '28px', color: '#1E293B', fontWeight: '700', margin: 0 };
const subTitle = { color: '#64748B', fontSize: '16px', marginTop: '5px' };
const statsGrid = { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '30px' };
const statCard = { backgroundColor: 'white', padding: '20px', borderRadius: '16px', border: '1px solid #E2E8F0', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' };
const statHeader = { display: 'flex', justifyContent: 'space-between', marginBottom: '15px' };
const statLabel = { color: '#64748B', fontSize: '14px', fontWeight: '500' };
const statValue = { fontSize: '32px', fontWeight: '700', color: '#1E293B', margin: 0 };
const statSubText = { fontSize: '12px', color: '#94A3B8' };
const loadingStyle = { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', color: '#0056A6', fontWeight: 'bold' };
const recentContainerStyle = { backgroundColor: 'white', padding: '24px', borderRadius: '16px', marginTop: '30px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' };
const tableWrapperStyle = { overflowX: 'auto' };
const tableStyle = { width: '100%', borderCollapse: 'collapse' };
const headerRowStyle = { borderBottom: '2px solid #F1F5F9', textAlign: 'left' };
const thStyle = { padding: '12px', color: '#64748B', fontSize: '13px', fontWeight: '600' };
const rowStyle = { borderBottom: '1px solid #F1F5F9' };
const tdStyle = { padding: '16px 12px', fontSize: '14px', color: '#334155' };
const editBtnStyle = { backgroundColor: '#E2E8F0', border: 'none', padding: '6px 10px', borderRadius: '8px', cursor: 'pointer', textDecoration: 'none', display: 'flex', alignItems: 'center' };
const deleteBtnStyle = { backgroundColor: '#FEE2E2', border: 'none', padding: '6px 10px', borderRadius: '8px', cursor: 'pointer', color: '#EF4444' };

export default Dashboard;