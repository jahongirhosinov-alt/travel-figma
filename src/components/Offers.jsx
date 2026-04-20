import React from 'react';

const Offers = () => {
    const offers = [
        {
            title: '70% Discount',
            desc: 'On your first flight booking with our app.',
            image: 'https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?auto=format&fit=crop&w=800&q=80'
        },
        {
            title: 'Free Hotel Stay',
            desc: 'Book a round trip and get 1 night free.',
            image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'
        }
    ];

    return (
        <section className="section">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-4)' }}>
                {offers.map((offer, idx) => (
                    <div key={idx} style={{
                        display: 'flex',
                        background: 'var(--bg-gray)',
                        borderRadius: 'var(--radius-lg)',
                        overflow: 'hidden',
                        boxShadow: 'var(--shadow-subtle)',
                        height: '240px'
                    }}>
                        <div style={{ flex: 1 }}>
                            <img src={offer.image} alt={offer.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div style={{ flex: 1, padding: 'var(--space-4)', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 'var(--space-2)' }}>
                            <h3 style={{ fontSize: '1.5rem' }}>{offer.title}</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{offer.desc}</p>
                            <button className="btn-primary" style={{ alignSelf: 'flex-start', marginTop: 'var(--space-2)' }}>Book Now</button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Offers;
