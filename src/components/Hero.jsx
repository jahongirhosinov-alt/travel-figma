import React from 'react';
import heroImage from '../assets/hero_background.png';

const Hero = () => {
    const categories = [
        { icon: '🏖', label: 'Beaches' },
        { icon: '🏜', label: 'Deserts' },
        { icon: '🏔', label: 'Mountains' },
        { icon: '🏙', label: 'Iconic Cities' },
        { icon: '🏠', label: 'Houseboats' },
        { icon: '🌾', label: 'Countryside' },
        { icon: '⛺', label: 'Camping' },
        { icon: '🏰', label: 'Castles' },
        { icon: '⛷', label: 'Skiing' },
        { icon: '🌴', label: 'Tropical' }
    ];

    return (
        <section className="hero" style={{
            height: '100vh',
            width: '100%',
            background: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '0 var(--space-10)',
            color: 'white',
            position: 'relative'
        }}>
            <div className="container">
                <h1 style={{ fontSize: '5.5rem', fontWeight: '700', lineHeight: '1.1', maxWidth: '600px', marginBottom: 'var(--space-8)' }}>
                    The whole world awaits.
                </h1>

                {/* Search Bar */}
                <div style={{
                    background: 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(16px)',
                    padding: '12px',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    width: '100%',
                    maxWidth: '1100px',
                    marginBottom: 'var(--space-10)'
                }}>
                    <div style={{ flex: 2, display: 'flex', alignItems: 'center', gap: '12px', padding: '0 16px' }}>
                        <span style={{ opacity: 0.7 }}>🔍</span>
                        <input type="text" placeholder="Search destinations, hotels" style={{ background: 'none', border: 'none', color: 'white', outline: 'none', fontSize: '1rem', width: '100%' }} />
                    </div>
                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '12px', padding: '0 16px', borderLeft: '1px solid rgba(255,255,255,0.2)' }}>
                        <span style={{ opacity: 0.7 }}>📅</span>
                        <input type="text" placeholder="Check in" style={{ background: 'none', border: 'none', color: 'white', outline: 'none', fontSize: '1rem', width: '100%' }} />
                    </div>
                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '12px', padding: '0 16px', borderLeft: '1px solid rgba(255,255,255,0.2)' }}>
                        <span style={{ opacity: 0.7 }}>📅</span>
                        <input type="text" placeholder="Check out" style={{ background: 'none', border: 'none', color: 'white', outline: 'none', fontSize: '1rem', width: '100%' }} />
                    </div>
                    <div style={{ flex: 1.5, display: 'flex', alignItems: 'center', gap: '12px', padding: '0 16px', borderLeft: '1px solid rgba(255,255,255,0.2)' }}>
                        <span style={{ opacity: 0.7 }}>👤</span>
                        <input type="text" placeholder="1 room, 2 adults" style={{ background: 'none', border: 'none', color: 'white', outline: 'none', fontSize: '1rem', width: '100%' }} />
                    </div>
                    <button style={{
                        background: 'white',
                        color: 'black',
                        padding: '16px 48px',
                        borderRadius: 'var(--radius-full)',
                        fontWeight: '700',
                        fontSize: '1rem'
                    }}>Search</button>
                </div>

                {/* Categories */}
                <div style={{ width: '100%' }}>
                    <h2 style={{ fontSize: '2rem', marginBottom: 'var(--space-4)' }}>Top categories</h2>
                    <div style={{ display: 'flex', gap: 'var(--space-6)', overflowX: 'auto', paddingBottom: '16px' }}>
                        {categories.map((cat, idx) => (
                            <div key={idx} style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: '8px',
                                minWidth: '80px',
                                cursor: 'pointer',
                                opacity: idx === 2 ? 1 : 0.7,
                                borderBottom: idx === 2 ? '3px solid white' : 'none',
                                paddingBottom: '8px'
                            }}>
                                <span style={{ fontSize: '1.75rem' }}>{cat.icon}</span>
                                <span style={{ fontSize: '0.9rem' }}>{cat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
