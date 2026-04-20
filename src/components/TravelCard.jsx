import React from 'react';

const TravelCard = ({ image, title, rating, duration, price, oldPrice }) => {
    return (
        <div style={{
            background: '#fff',
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            cursor: 'pointer',
            width: '250px',
            flex: '0 0 auto',
            flexShrink: 0
        }}>
            <div style={{ height: '220px', position: 'relative' }}>
                <img src={image} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', top: '16px', right: '16px', fontSize: '1.5rem' }}>🤍</div>
            </div>
            <div style={{ padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>{title}</h3>
                    <div style={{ fontWeight: '500' }}>⭐ {rating}</div>
                </div>
                <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem', marginBottom: '16px' }}>{duration}</p>

                <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
                    <div style={{ textAlign: 'center' }}><div style={{ fontSize: '1.1rem' }}>✈</div><span style={{ fontSize: '0.7rem', color: 'var(--text-gray)' }}>2 Flights</span></div>
                    <div style={{ textAlign: 'center' }}><div style={{ fontSize: '1.1rem' }}>🏨</div><span style={{ fontSize: '0.7rem', color: 'var(--text-gray)' }}>1 Hotel</span></div>
                    <div style={{ textAlign: 'center' }}><div style={{ fontSize: '1.1rem' }}>🚗</div><span style={{ fontSize: '0.7rem', color: 'var(--text-gray)' }}>2 Transfers</span></div>
                    <div style={{ textAlign: 'center' }}><div style={{ fontSize: '1.1rem' }}>🏃</div><span style={{ fontSize: '0.7rem', color: 'var(--text-gray)' }}>4 Activities</span></div>
                </div>

                <ul style={{ paddingLeft: '20px', color: 'var(--text-gray)', fontSize: '0.85rem', marginBottom: '20px', listStyle: 'disc' }}>
                    <li>Tour combo with return airport transfer</li>
                    <li>City Tour</li>
                    <li>Curious Corner</li>
                </ul>

                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                    <span style={{ textDecoration: 'line-through', color: 'var(--text-gray)', fontSize: '0.9rem' }}>₹{oldPrice}</span>
                    <span style={{ fontSize: '1.5rem', fontWeight: '800' }}>₹{price}</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-gray)' }}>Per person</span>
                </div>
            </div>
        </div>
    );
};

export default TravelCard;
