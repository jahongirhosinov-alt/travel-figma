import React from 'react';

const PropertyTypes = () => {
    const properties = [
        { name: 'Hotel', image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80' },
        { name: 'Apartment', image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80' },
        { name: 'Resort', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80' },
        { name: 'Villa', image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=600&q=80' }
    ];

    return (
        <section className="section">
            <h2 style={{ marginBottom: 'var(--space-4)' }}>Browse by Property Type</h2>
            <div className="grid-4">
                {properties.map((prop, idx) => (
                    <div key={idx} style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 'var(--space-2)',
                        cursor: 'pointer'
                    }}>
                        <div style={{
                            height: '180px',
                            borderRadius: 'var(--radius-md)',
                            overflow: 'hidden',
                            boxShadow: 'var(--shadow-subtle)'
                        }}>
                            <img src={prop.image} alt={prop.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }}
                                onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                                onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} />
                        </div>
                        <div style={{ fontWeight: '600' }}>{prop.name}</div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default PropertyTypes;
