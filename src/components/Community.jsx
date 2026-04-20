import React from 'react';

const Community = () => {
    const posts = [
        { country: 'Iceland', desc: 'Exploring the Northern Lights was a dream come true!', image: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=600&q=80' },
        { country: 'Italy', desc: 'The best pasta I have ever had was in a small alley in Rome.', image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=600&q=80' },
        { country: 'Morocco', desc: 'The colors of Marrakech are absolutely breath-taking.', image: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=600&q=80' },
        { country: 'Peru', desc: 'Hiking to Machu Picchu is a life-changing experience.', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=600&q=80' }
    ];

    return (
        <section className="section">
            <h2 style={{ marginBottom: 'var(--space-4)', textAlign: 'center' }}>Connect with other travelers in our community</h2>
            <div className="grid-4">
                {posts.map((post, idx) => (
                    <div key={idx} style={{
                        background: 'var(--white)',
                        borderRadius: 'var(--radius-md)',
                        overflow: 'hidden',
                        boxShadow: 'var(--shadow-subtle)'
                    }}>
                        <div style={{ height: '200px' }}>
                            <img src={post.image} alt={post.country} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div style={{ padding: 'var(--space-2)' }}>
                            <div style={{ fontWeight: 'bold', color: 'var(--primary-blue)' }}>{post.country}</div>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>{post.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Community;
