import React from 'react';
import { Link } from 'react-router-dom';

const Accueil = () => {
    return (
        <div style={{ backgroundColor: '#F5F5F5' }}>
            {/* SECTION HERO */}
            <section style={heroSection}>
                <div style={heroText}>
                    <h1 style={heroTitle}>Gérez vos sinistres automobiles en toute simplicité</h1>
                    <p style={heroSub}>Déclarez, suivez et gérez vos sinistres en ligne. Une plateforme digitale moderne pour une expérience client optimale.</p>
                    <div style={{ display: 'flex', gap: '15px' }}>
                        <Link to="/register" style={btnWhite}>Créer un compte</Link>
                        <Link to="/login" style={btnOutline}>Se connecter</Link>
                    </div>
                </div>
                <div style={heroImageContainer}>
                    <img src="/images/car.jpeg" alt="Accident" style={imgStyle} />
                </div>
            </section>

            {/* SECTION POURQUOI CHOISIR */}
            {/* SECTION POURQUOI CHOISIR (6 CARTES) */}
<section style={sectionPadding}>
    <h2 style={centerTitle}>Pourquoi choisir AutoAssure ?</h2>
    <p style={centerSub}>Une plateforme complète pour simplifier la gestion de vos sinistres</p>
    
    <div style={grid3}>
        <Card 
            title="Déclaration en ligne" 
            text="Déclarez votre sinistre en quelques clics depuis chez vous, 24h/24 et 7j/7."
            svg={<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>} // Icône Document
        />
        <Card 
            title="Suivi en temps réel" 
            text="Suivez l'évolution de votre dossier en temps réel et recevez des notifications."
            svg={<circle cx="12" cy="12" r="10"></circle>} // Icône Horloge (simplifiée)
        />
        <Card 
            title="Notifications automatiques" 
            text="Restez informé à chaque étape grâce aux notifications automatiques."
            svg={<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>} // Icône Cloche
        />
        <Card 
            title="Sécurité des données" 
            text="Vos données sont protégées et sécurisées selon les normes les plus strictes."
            svg={<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>} // Icône Bouclier
        />
        <Card 
            title="Traitement rapide" 
            text="Nos équipes traitent vos dossiers rapidement pour une résolution efficace."
            svg={<polyline points="20 6 9 17 4 12"></polyline>} // Icône Check/Vitesse
        />
        <Card 
            title="Support dédié" 
            text="Une équipe à votre écoute pour vous accompagner dans vos démarches."
            svg={<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>} // Icône Utilisateur
        />
    </div>
</section>

            {/* SECTION BANNIÈRE BLEUE */}
            <section style={blueBanner}>
                <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Prêt à simplifier la gestion de vos sinistres ?</h2>
                <p style={{ marginBottom: '30px' }}>Rejoignez des milliers d'assurés qui nous font confiance</p>
                <Link to="/declarer" style={btnWhite}>Commencer maintenant</Link>
            </section>

            {/* FOOTER */}
           <footer style={footerStyle}>
    {/* Conteneur principal des colonnes */}
    <div style={footerGrid}>
        
        {/* Colonne 1 : Logo et Description */}
       <div style={footerColumn}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
        {/* On utilise le logo qui est dans public/images/logo.png */}
        <img 
    src="/images/logo.png" 
    alt="Logo" 
    style={{ 
        height: '45px', 
        width: 'auto', 
        borderRadius: '5px', // Optionnel : arrondit les bords du logo
        display: 'block'     // Force l'affichage
    }} 
/>
    </div>
    <p style={footerText}>
        Plateforme digitale de gestion et suivi des sinistres automobiles au Maroc.
    </p>
</div>
        {/* Colonne 2 : Navigation */}
        <div style={footerColumn}>
            <h4 style={footerTitle}>Navigation</h4>
            <ul style={footerList}>
                <li><Link to="/" style={footerLink}>Accueil</Link></li>
                <li><Link to="/prevention" style={footerLink}>Prévention</Link></li>
                <li><Link to="/contact" style={footerLink}>Contact</Link></li>
            </ul>
        </div>

        {/* Colonne 3 : Services */}
        <div style={footerColumn}>
            <h4 style={footerTitle}>Services</h4>
            <ul style={footerList}>
                <li>Déclaration de sinistre</li>
                <li>Suivi en ligne</li>
                <li>Gestion des documents</li>
                <li>Notifications automatiques</li>
            </ul>
        </div>

        {/* Colonne 4 : Contact */}
        <div style={footerColumn}>
            <h4 style={footerTitle}>Contact</h4>
            <ul style={footerList}>
                <li style={contactItem}>📧 contact@autoassure.ma</li>
                <li style={contactItem}>📞 +212 5XX-XXXXXX</li>
                <li style={contactItem}>📍 Casablanca, Maroc</li>
            </ul>
        </div>
    </div>

    {/* Ligne de Copyright tout en bas */}
    <div style={copyrightBar}>
        © 2026 AutoAssure. Tous droits réservés.
    </div>
</footer>
        </div>
    );
};

const Card = ({ title, text, svg }) => (
    <div style={cardStyle}>
        <div style={iconBox}>
            <svg 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="#0056A6" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
            >
                {svg}
            </svg>
        </div>
        <h3 style={{ margin: '15px 0', fontSize: '18px', color: '#333' }}>{title}</h3>
        <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.5' }}>{text}</p>
    </div>
);

// STYLES (hoisted)
const heroSection = { 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'space-between',

    minHeight: '500px', // Hauteur fixe pour le bloc bleu
    padding: '0 80px', 
    backgroundColor: '#1E63C3', 
    color: '#fff', 
    gap: '60px',
    overflow: 'hidden' // Pour éviter que l'image ne dépasse
};

const heroText = { 
    flex: 1,
    paddingRight: '20px'
};

const heroTitle = { 
    fontSize: '2.8rem', // Taille plus proche du Figma
    fontWeight: 'bold', 
    lineHeight: '1.1',
    marginBottom: '20px'
};

const heroImageContainer = { 
    flex: 1, 
    display: 'flex', 
    justifyContent: 'center',
    alignItems: 'center'
};
const heroSub = { 
    fontSize: '1.1rem', 
    lineHeight: '1.6', 
    marginBottom: '35px', 
    opacity: '0.9',
    maxWidth: '500px' // Pour garder le texte bien lisible comme sur Figma
};
const imgStyle = { 
    width: '100%', 
    maxHeight: '380px', // On limite la hauteur de l'image
    objectFit: 'cover', // L'image remplit proprement sans se déformer
    borderRadius: '15px', 
    boxShadow: '0 20px 40px rgba(0,0,0,0.3)' 
};
const btnWhite = { 
    padding: '12px 30px', 
    backgroundColor: '#fff', 
    color: '#1E63C3', 
    borderRadius: '6px', // Coins légèrement arrondis comme Figma
    textDecoration: 'none', 
    fontWeight: '600' 
};

const btnOutline = { 
    padding: '12px 30px', 
    border: '1.5px solid #fff', 
    color: '#fff', 
    borderRadius: '6px', 
    textDecoration: 'none' 
};
const sectionPadding = { padding: '80px' };
const centerTitle = { textAlign: 'center', fontSize: '2.5rem', color: '#333' };
const centerSub = { textAlign: 'center', color: '#777', marginBottom: '50px' };

const grid3 = { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(3, 1fr)', // 3 colonnes
    gap: '30px', 
    maxWidth: '1100px', 
    margin: '0 auto' 
};

const cardStyle = { 
    backgroundColor: '#fff', 
    padding: '30px', 
    borderRadius: '15px', 
    textAlign: 'left', // Texte à gauche comme sur le Figma
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
    transition: 'transform 0.3s'
};

const iconBox = { 
    width: '45px', 
    height: '45px', 
    backgroundColor: '#E8F1FF', // Bleu très clair pour le fond de l'icône
    borderRadius: '10px', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center' 
};
const blueBanner = { backgroundColor: '#1E63C3', color: '#fff', textAlign: 'center', padding: '80px 20px',margin:'20px 2px' };
const footerStyle = {
    backgroundColor: '#0056A6', // Le bleu de ton Figma
    color: '#fff',
    padding: '60px 80px 20px 80px', // Plus de padding en haut, moins en bas
    fontFamily: 'Arial, sans-serif'
};

const footerGrid = {
    display: 'grid',
    gridTemplateColumns: '1.5fr 1fr 1fr 1.5fr', // Colonnes inégales pour un meilleur look
    gap: '40px',
    marginBottom: '50px'
};

const footerColumn = {
    display: 'flex',
    flexDirection: 'column'
};

const footerTitle = {
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '25px',
    color: '#fff'
};

const footerText = {
    fontSize: '14px',
    lineHeight: '1.6',
    color: '#E0E0E0',
    maxWidth: '250px'
};

const footerList = {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    fontSize: '14px',
    color: '#E0E0E0',
    lineHeight: '2.5' // Espace entre les lignes
};

const footerLink = {
    color: '#E0E0E0',
    textDecoration: 'none',
    transition: '0.3s'
};

const contactItem = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '10px'
};

const copyrightBar = {
    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
    paddingTop: '20px',
    textAlign: 'center',
    fontSize: '13px',
    color: '#B0B0B0'
};
export default Accueil;