import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { FaArrowLeft, FaFileAlt } from 'react-icons/fa';

const HistoriqueClient = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistorique = async () => {
            try {
                // Cette route doit retourner le client + ses sinistres
                const res = await api.get(`employe/clients/${id}/historique`);
                setData(res.data);
                setLoading(false);
            } catch (err) {
                console.error("Erreur historique:", err);
                setLoading(false);
            }
        };
        fetchHistorique();
    }, [id]);

    if (loading) return <div style={{padding: '40px'}}>Chargement de l'historique...</div>;
    if (!data) return <div style={{padding: '40px'}}>Client introuvable.</div>;

    return (
        <div style={{ padding: '40px' }}>
            <button onClick={() => navigate(-1)} style={btnBack}>
                <FaArrowLeft /> Retour à la liste
            </button>

            <h2 style={{marginTop: '20px'}}>Dossiers de {data.client.name}</h2>
            <p style={{color: '#64748B'}}>Email: {data.client.email}</p>

            <div style={listContainer}>
                {data.sinistres.map(sin => (
                    <div key={sin.id} style={sinistreCard}>
                        <div>
                            <div style={{fontWeight: 'bold'}}>#{sin.reference || `SIN-${sin.id}`}</div>
                            <div style={{fontSize: '14px', color: '#64748B'}}>{sin.type_accident}</div>
                        </div>
                        <span style={statusBadge(sin.statut)}>{sin.statut}</span>
                    </div>
                ))}
                {data.sinistres.length === 0 && <p>Aucun sinistre pour ce client.</p>}
            </div>
        </div>
    );
};

// Styles rapides
const btnBack = { display: 'flex', alignItems: 'center', gap: '8px', border: 'none', background: 'none', cursor: 'pointer', color: '#0056A6', fontWeight: 'bold' };
const listContainer = { marginTop: '30px', display: 'flex', flexDirection: 'column', gap: '15px' };
const sinistreCard = { backgroundColor: 'white', padding: '20px', borderRadius: '12px', border: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' };
const statusBadge = (status) => ({
    padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold',
    backgroundColor: status === 'valide' ? '#DCFCE7' : '#FEF3C7',
    color: status === 'valide' ? '#166534' : '#92400E'
});

export default HistoriqueClient;