import React from 'react';

const AppDownload = () => {
    return (
        <section className="section" style={{
            background: 'linear-gradient(rgba(135,206,235, 0.2), rgba(135,206,235, 0.1))',
            padding: 'var(--space-10) 0'
        }}>
            <div className="container" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)' }}>
                <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
                    <div style={{
                        width: '300px',
                        height: '600px',
                        background: '#1A1D1F',
                        borderRadius: '40px',
                        border: '8px solid #333',
                        position: 'relative',
                        overflow: 'hidden',
                        boxShadow: 'var(--shadow-medium)'
                    }}>
                        <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=400&q=80" alt="App interface" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                </div>
                <div style={{ flex: 1 }}>
                    <h2 style={{ fontSize: '3rem', marginBottom: 'var(--space-2)' }}>Your all-in-one travel app.</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: 'var(--space-4)', fontSize: '1.1rem' }}>
                        Book flights, hotels, and experiences in seconds. Get real-time updates and exclusive deals.
                    </p>
                    <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
                        <input type="email" placeholder="Enter your email" style={{
                            flex: 1,
                            padding: '12px 20px',
                            borderRadius: 'var(--radius-full)',
                            border: '1px solid var(--text-muted)',
                            outline: 'none'
                        }} />
                        <button className="btn-primary">Get App Link</button>
                    </div>
                    <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                        <button style={{ background: '#000', color: '#fff', padding: '10px 20px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span>🍎</span> App Store
                        </button>
                        <button style={{ background: '#000', color: '#fff', padding: '10px 20px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span>🤖</span> Google Play
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AppDownload;
