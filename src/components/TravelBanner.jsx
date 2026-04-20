import React from 'react';

const TravelBanner = () => {
    return (
        <section className="section" style={{
            background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            height: '300px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            margin: 'var(--space-6) 0'
        }}>
            <div style={{ textAlign: 'center' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: 'var(--space-2)' }}>Plan your trip with travel expert</h2>
                <p style={{ opacity: 0.9 }}>Get personalized itineraries and expert advice for your next adventure.</p>
            </div>
        </section>
    );
};

export default TravelBanner;
