import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TravelCard from './components/TravelCard';
import Footer from './components/Footer';

function App() {
  const beachDestinations = [
    { title: 'Swiss Alps', price: '88,952', oldPrice: '88,952', rating: '4.7', duration: '3Days 4 Nights', image: 'https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&w=400&q=80' },
    { title: 'Hallstatt', price: '88,952', oldPrice: '88,952', rating: '4.9', duration: '3Days 4 Nights', image: 'https://images.unsplash.com/photo-1520608421441-67c96dc41d63?auto=format&fit=crop&w=400&q=80' },
    { title: 'Faroe Island', price: '88,952', oldPrice: '88,952', rating: '4.5', duration: '3Days 4 Nights', image: 'https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?auto=format&fit=crop&w=400&q=80' },
    { title: 'Innsbruck', price: '88,952', oldPrice: '88,952', rating: '4.9', duration: '3Days 4 Nights', image: 'https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&w=400&q=80' }
  ];

  return (
    <div className="app">
      <Navbar />
      <Hero />

      <main style={{ padding: 'var(--space-10) 0' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-10)' }}>

          <section className="section">
            <h2 className="section-title">Popular Beach Destinations</h2>
            <div className="horizontal-scroll">
              {beachDestinations.map((d, i) => <TravelCard key={i} {...d} />)}
            </div>
          </section>

          <section className="section">
            <h2 className="section-title">Recently Viewed</h2>
            <div style={{ display: 'flex', gap: 'var(--space-4)', overflowX: 'auto', paddingBottom: '10px', flexWrap: 'nowrap' }}>
              <TravelCard {...beachDestinations[1]} />
              <TravelCard {...beachDestinations[3]} />
              <div style={{
                flex: '0 0 auto',
                width: '350px',
                background: 'linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)), url("https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=400&q=80")',
                backgroundSize: 'cover',
                borderRadius: '16px',
                color: 'white',
                padding: 'var(--space-6)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center'
              }}>
                <h3 style={{ fontSize: '2rem', marginBottom: '12px' }}>Summer Bonanza!</h3>
                <p style={{ opacity: 0.9, fontSize: '0.9rem', marginBottom: '8px' }}>Enjoy comfortable transfers in shared coaches</p>
                <p style={{ opacity: 0.9, fontSize: '0.9rem', marginBottom: '8px' }}>Choose from 5 flights per week</p>
                <p style={{ opacity: 0.9, fontSize: '0.9rem' }}>Get a free Rapid Antigen Test at selected hotels</p>
              </div>
            </div>
          </section>

          <section className="section">
            <h2 className="section-title">All Inclusive Packages!</h2>
            <div className="horizontal-scroll">
              <TravelCard title="Val di Funes" rating="4.7" duration="3Days 4 Nights" price="88,952" oldPrice="88,952" image="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80" />
              <TravelCard title="Ushuaia" rating="4.9" duration="3Days 4 Nights" price="88,952" oldPrice="88,952" image="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80" />
              <TravelCard title="Berchtesgaden" rating="4.5" duration="3Days 4 Nights" price="88,952" oldPrice="88,952" image="https://images.unsplash.com/photo-1472712739516-7ad2b786e1f7?auto=format&fit=crop&w=400&q=80" />
              <TravelCard title="Fussen" rating="4.7" duration="3Days 4 Nights" price="88,952" oldPrice="88,952" image="https://images.unsplash.com/photo-1549213821-4708d624e1d1?auto=format&fit=crop&w=400&q=80" />
            </div>
          </section>

          <section className="section">
            <h2 className="section-title">Honeymoon Freebies Special</h2>
            <div className="horizontal-scroll">
              <TravelCard title="Mauritius" rating="4.7" duration="3Days 4 Nights" price="88,952" oldPrice="88,952" image="https://images.unsplash.com/photo-1589310243389-96a0483bc130?auto=format&fit=crop&w=400&q=80" />
              <TravelCard title="Havelock" rating="4.9" duration="3Days 4 Nights" price="88,952" oldPrice="88,952" image="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80" />
              <TravelCard title="Whitsunday Islands" rating="4.5" duration="3Days 4 Nights" price="88,952" oldPrice="88,952" image="https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=400&q=80" />
              <TravelCard title="Maldives" rating="4.9" duration="3Days 4 Nights" price="88,952" oldPrice="88,952" image="https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=400&q=80" />
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
