import React from 'react';

const Navbar = () => {
    return (
        <nav style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            zIndex: 1000,
            padding: 'var(--space-4) 0',
            color: 'white',
            display: 'flex',
            alignItems: 'center'
        }}>
            <div className="container flex-between">
                <div style={{ fontSize: '2rem', fontWeight: '800', letterSpacing: '-1px' }}>trxvl.</div>
                <ul style={{ display: 'flex', gap: 'var(--space-5)', fontWeight: '400', fontSize: '1.1rem' }}>
                    <li><a href="#" style={{ borderBottom: '2px solid white', paddingBottom: '4px' }}>Home</a></li>
                    <li><a href="#">Stays</a></li>
                    <li><a href="#">Flights</a></li>
                    <li><a href="#">Packages</a></li>
                </ul>
                <div style={{ display: 'flex', gap: 'var(--space-6)', alignItems: 'center' }}>
                    <a href="#" style={{ fontWeight: '500' }}>Sign Up</a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
