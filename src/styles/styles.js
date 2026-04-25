// src/styles/sharedStyles.js

export const theme = {
    colors: {
        primary: '#0056A6',
        background: '#F5F7FA',
        textDark: '#1E293B',
        textLight: '#64748B',
        white: '#ffffff',
        border: '#E2E8F0',
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444'
    }
};

export const sharedStyles = {
    pageContainer: { display: 'flex', backgroundColor: theme.colors.background, minHeight: '100vh' },
    mainContent: { flex: 1, padding: '30px 40px', marginLeft: '260px' },
    sectionWhite: { backgroundColor: 'white', padding: '25px', borderRadius: '16px', border: `1px solid ${theme.colors.border}`, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' },
    mainTitle: { fontSize: '24px', fontWeight: '800', color: theme.colors.textDark, marginBottom: '25px' },
    // Ajoute ici tous les styles que je t'ai donnés plus haut
};