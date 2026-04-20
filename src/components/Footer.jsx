import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            background: '#000',
            color: 'white',
            padding: 'var(--space-10) 0 var(--space-4) 0'
        }}>
            <div className="container">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-8)' }}>
                    <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '2rem', fontWeight: '800', marginBottom: 'var(--space-4)' }}>trxvl.</div>
                    </div>
                    <div style={{ flex: 3, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)' }}>
                        <div>
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', opacity: 0.6, fontSize: '0.85rem' }}>
                                <li>Seslendirime ve Alt Jazz</li>
                                <li>Media Market</li>
                                <li>Gillie</li>
                                <li>Size Last</li>
                            </ul>
                        </div>
                        <div>
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', opacity: 0.6, fontSize: '0.85rem' }}>
                                <li>Self Betimes</li>
                                <li>Yatirimci Iliskileri</li>
                                <li>Basal Himmler</li>
                            </ul>
                        </div>
                        <div>
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', opacity: 0.6, fontSize: '0.85rem' }}>
                                <li>Yard Market</li>
                                <li>Is Imkanlari</li>
                                <li>Car Tercihleri</li>
                            </ul>
                        </div>
                        <div>
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', opacity: 0.6, fontSize: '0.85rem' }}>
                                <li>Hedge Karia</li>
                                <li>Mullein Kosullari</li>
                                <li>Autumnal Bulgier</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 'var(--space-4)' }}>
                    <div style={{ opacity: 0.4, fontSize: '0.75rem' }}>© 2026 trxvl. All rights reserved.</div>
                    <div style={{ display: 'flex', gap: 'var(--space-4)', fontSize: '1.25rem' }}>
                        <span>f</span>
                        <span>📷</span>
                        <span>🐦</span>
                        <span>📺</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
