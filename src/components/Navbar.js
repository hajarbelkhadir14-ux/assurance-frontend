import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav style={nStyle}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img src="/images/logo.png" alt="Logo" style={{ height: '40px' }} />
            </div>
            <div style={linksStyle}>
                <Link to="/" style={lStyle}>Accueil</Link>
                <Link to="/prevention" style={lStyle}>Prévention</Link>
                <Link to="/contact" style={lStyle}>Contact</Link>
                <Link to="/login" style={btnConnexion}>Connexion</Link>
                <Link to="/register" style={btnInscription}>Inscription</Link>
                
            </div>
        </nav>
    );
};

const nStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 80px', backgroundColor: '#fff' };
const linksStyle = { display: 'flex', alignItems: 'center', gap: '25px' };
const lStyle = { textDecoration: 'none', color: '#555' };
const btnConnexion = { padding: '8px 20px', border: '1px solid #0056A6', borderRadius: '8px', color: '#0056A6', textDecoration: 'none' };
const btnInscription = { padding: '8px 20px', backgroundColor: '#0056A6', borderRadius: '8px', color: '#fff', textDecoration: 'none' };

export default Navbar;