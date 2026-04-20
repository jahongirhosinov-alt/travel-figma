import React from 'react';

const Categories = () => {
    const categories = [
        { icon: '🏖', label: 'Beaches' },
        { icon: '🏔', label: 'Mountains' },
        { icon: '🏙', label: 'Cities' },
        { icon: '⛺', label: 'Camping' },
        { icon: '🏰', label: 'Castles' },
        { icon: '⛷', label: 'Skiing' },
        { icon: '🚢', label: 'Cruises' }
    ];

    return (
        <section className="section" style={{
            position: 'relative',
            zIndex: 1
        }}>
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: 'var(--space-6)',
                overflowX: 'auto',
                padding: 'var(--space-2) 0',
                scrollbarWidth: 'none'
            }}>
                {categories.map((cat, idx) => (
                    <div key={idx} style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 'var(--space-1)',
                        minWidth: '80px',
                        cursor: 'pointer'
                    }}>
                        <span style={{ fontSize: '1.5rem' }}>{cat.icon}</span>
                        <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{cat.label}</span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Categories;
