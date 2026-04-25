import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { FaFileInvoice, FaSearch, FaEye, FaCalendarAlt, FaUser } from 'react-icons/fa';

const AdminSinistreList = () => {
    const navigate = useNavigate();
    const [sinistres, setSinistres] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSinistres = async () => {
            try {
                const res = await api.get('/admin/sinistres');
                // Gestion de la structure de données Laravel (pagination ou simple array)
                const data = Array.isArray(res.data) ? res.data : res.data.data;
                setSinistres(data || []);
            } catch (err) {
                console.error("Erreur chargement sinistres:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchSinistres();
    }, []);

    const filteredSinistres = sinistres.filter(s => 
        s.type_accident?.toLowerCase().includes(searchTerm.toLowerCase()) || 
        s.client?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.id.toString().includes(searchTerm)
    );

    if (loading) return <div style={loaderStyle}>Analyse des dossiers en cours...</div>;

    return (
        <div style={pageContainer}>
            <div style={headerSection}>
                <h2 style={title}>Tous les Sinistres</h2>
                <div style={searchBarContainer}>
                    <FaSearch style={searchIcon} />
                    <input 
                        type="text" 
                        placeholder="Rechercher par ID, client ou type..." 
                        style={searchInput}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div style={tableWrapper}>
                <table style={table}>
                    <thead>
                        <tr style={thRow}>
                            <th style={th}>ID</th>
                            <th style={th}><FaUser /> Client</th>
                            <th style={th}>Type de Sinistre</th>
                            <th style={th}><FaCalendarAlt /> Date</th>
                            <th style={th}>Statut</th>
                            <th style={th} align="right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredSinistres.map(s => (
                            <tr key={s.id} style={tr}>
                                <td style={{...td, fontWeight: '700'}}>#{s.id}</td>
                                <td style={td}>{s.client?.name || 'Inconnu'}</td>
                                <td style={td}>{s.type_accident}</td>
                                <td style={td}>{s.date_accident}</td>
                                <td style={td}>
                                    <span style={statusBadge(s.statut)}>{s.statut}</span>
                                </td>
                                <td style={td} align="right">
                                    <button 
                                        onClick={() => navigate(`/admin/sinistres/${s.id}`)}
                                        style={viewBtn}
                                    >
                                        <FaEye /> Voir Détails
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredSinistres.length === 0 && (
                    <div style={emptyState}>Aucun dossier de sinistre trouvé.</div>
                )}
            </div>
        </div>
    );
};

// --- STYLES CORRIGÉS ---
const pageContainer = { 
    padding: '40px', 
    backgroundColor: '#F8FAFC', 
    minHeight: '100vh',
    marginLeft: '50px', // Espace pour la Sidebar
    width: '90%', 
    boxSizing: 'border-box' 
};

const headerSection = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' };
const title = { fontSize: '24px', fontWeight: '800', color: '#1E293B', margin: 0 };

const searchBarContainer = { position: 'relative', width: '300px'  };
const searchIcon = { position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' };
const searchInput = { width: '100%', padding: '12px 12px 12px 40px', borderRadius: '12px', border: '1px solid #E2E8F0', outline: 'none', fontSize: '14px', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' };

const tableWrapper = { backgroundColor: 'white', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', overflow: 'hidden' };
const table = { width: '100%', borderCollapse: 'collapse' };
const thRow = { backgroundColor: '#F8FAFC', borderBottom: '2px solid #F1F5F9' };
const th = { padding: '18px 20px', textAlign: 'left', color: '#64748B', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase' };
const tr = { borderBottom: '1px solid #F1F5F9', transition: '0.2s', cursor: 'default' };
const td = { padding: '18px 20px', fontSize: '14px', color: '#475569' };

const statusBadge = (status) => ({
    padding: '6px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: '800', textTransform: 'uppercase',
    backgroundColor: status === 'En cours' ? '#FEF3C7' : status === 'Validé' ? '#D1FAE5' : status === 'Terminé' ? '#DBEAFE' : '#FEE2E2',
    color: status === 'En cours' ? '#92400E' : status === 'Validé' ? '#065F46' : status === 'Terminé' ? '#1E40AF' : '#991B1B'
});

const viewBtn = { 
    backgroundColor: '#EEF2FF', color: '#4F46E5', border: 'none', padding: '8px 16px', 
    borderRadius: '8px', cursor: 'pointer', fontWeight: '700', fontSize: '12px',
    display: 'inline-flex', alignItems: 'center', gap: '8px', transition: '0.2s'
};

const emptyState = { padding: '60px', textAlign: 'center', color: '#94A3B8', fontSize: '15px', fontWeight: '500' };
const loaderStyle = { padding: '100px', textAlign: 'center', color: '#0056A6', fontWeight: 'bold', marginLeft: '280px' };

export default AdminSinistreList;