import React from 'react';

const Destinations = () => {
    const destinations = [
        { name: 'Bali, Indonesia', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80' },
        { name: 'Paris, France', image: 'https://images.unsplash.com/photo-1502602898657-3e917240a182?auto=format&fit=crop&w=600&q=80' },
        { name: 'Tokyo, Japan', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=600&q=80' },
        { name: 'Swiss Alps', image: 'https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&w=600&q=80' }
    ];

    return (
        <section className="section" style={{ marginTop: '-80px' }}>
            <h2 style={{ marginBottom: 'var(--space-4)' }}>Top Vacation Destinations</h2>
            <div className="grid-4">
                {destinations.map((dest, idx) => (
                    <div key={idx} style={{
                        position: 'relative',
                        height: '300px',
                        borderRadius: 'var(--radius-lg)',
                        overflow: 'hidden',
                        boxShadow: 'var(--shadow-subtle)',
                        cursor: 'pointer'
                    }}>
                        <img src={dest.image} alt={dest.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            width: '100%',
                            padding: 'var(--space-2)',
                            background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                            color: 'white',
                            fontWeight: '600'
                        }}>
                            {dest.name}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Destinations;
