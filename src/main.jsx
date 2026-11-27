import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDownRight, ArrowRight, Check, ChevronDown, Clock3, Compass,
  Globe2, Heart, MapPin, Menu, MessageCircle, ShieldCheck, Star,
  Users, X, CalendarDays, Mail, Phone, Plane, Waves, Mountain
} from 'lucide-react';
import './styles.css';

const tours = [
  {
    id: 'rocinha', category: 'Culture', city: 'Rio de Janeiro', title: 'Rocinha: Life Through Local Eyes',
    subtitle: 'A respectful, locally guided community experience',
    price: 250, duration: '4 hours', group: 'Small groups', tag: 'Local favourite',
    image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1200&q=85',
    description: 'Discover the stories, culture and everyday rhythms of Rocinha with a local guide. Visit viewpoints, walk through lively streets and learn about the community beyond the headlines.',
    includes: ['Local bilingual guide', 'Motor-taxi ride up the hill', 'Scenic viewpoints', 'Local history and culture'],
    meeting: 'São Conrado Metro Station (exit toward Rocinha)',
  },
  {
    id: 'helicopter', category: 'Adventure', city: 'Rio de Janeiro', title: 'Rio from Above: Helicopter Flight',
    subtitle: 'Iconic beaches, mountains and city views',
    price: 1200, duration: '30 minutes', group: 'Up to 3 guests', tag: 'Once in a lifetime',
    image: 'https://images.unsplash.com/photo-1506947411487-a56738267384?auto=format&fit=crop&w=1200&q=85',
    description: 'See Rio’s legendary coastline and landmarks from the air. We help coordinate the experience and explain the available flight options before you confirm.',
    includes: ['Booking assistance', 'Flight option coordination', 'Pre-flight information', 'Personal support'],
    meeting: 'Exact heliport and flight details confirmed before payment',
  },
  {
    id: 'city', category: 'Culture', city: 'Rio de Janeiro', title: 'Rio Highlights: City Discovery',
    subtitle: 'A city tour shaped around your interests',
    price: 350, duration: '5 hours', group: 'Private or small group', tag: 'Great first day',
    image: 'https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?auto=format&fit=crop&w=1200&q=85',
    description: 'Get to know Rio with a local guide. Explore selected landmarks, neighbourhoods and viewpoints, with time for questions, photos and local recommendations.',
    includes: ['Local guide', 'Customisable route', 'Photo stops', 'Local recommendations'],
    meeting: 'Agreed with your guide after booking request',
  },
  {
    id: 'island', category: 'Nature', city: 'Rio de Janeiro region', title: 'Island Escape & Coastal Day',
    subtitle: 'Clear water, tropical scenery and a slower pace',
    price: 590, duration: 'Full day', group: 'Small groups', tag: 'Coastal escape',
    image: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=85',
    description: 'Spend a day discovering Brazil’s beautiful coastline. Tell us your dates and preferred pace, and we’ll help match you with the right island or coastal experience.',
    includes: ['Trip planning assistance', 'Local activity recommendations', 'Meeting details before confirmation'],
    meeting: 'Departure point depends on the selected destination',
  },
  {
    id: 'hike', category: 'Nature', city: 'Rio de Janeiro', title: 'Tropical Trails & Viewpoints',
    subtitle: 'Explore Rio’s greener side with a guide',
    price: 280, duration: '3–4 hours', group: 'Small groups', tag: 'Nature lovers',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85',
    description: 'Leave the busy streets behind and explore forest trails and memorable viewpoints. The route is selected based on weather, fitness level and your interests.',
    includes: ['Route planning', 'Local guide', 'Scenic stops', 'Pre-tour preparation tips'],
    meeting: 'Confirmed according to the selected trail',
  },
  {
    id: 'bbq', category: 'Food & Nightlife', city: 'Rio de Janeiro', title: 'Brazilian BBQ & Local Vibes',
    subtitle: 'Good food, music and a warm local welcome',
    price: 220, duration: '3 hours', group: 'Private groups available', tag: 'Made to share',
    image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=1200&q=85',
    description: 'Enjoy a social Brazilian food experience with local flavour. Let us know your group size and preferences so we can confirm the right setup and final price.',
    includes: ['Experience coordination', 'Food and venue details before booking', 'Group-friendly planning'],
    meeting: 'Venue shared once the experience is confirmed',
  },
];

const categories = ['All experiences', 'Culture', 'Adventure', 'Nature', 'Food & Nightlife'];
const money = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(value);

function App() {
  const [activeCategory, setActiveCategory] = useState('All experiences');
  const [search, setSearch] = useState('');
  const [selectedTour, setSelectedTour] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [saved, setSaved] = useState([]);

  const visibleTours = useMemo(() => tours.filter(tour => {
    const categoryMatch = activeCategory === 'All experiences' || tour.category === activeCategory;
    const q = search.trim().toLowerCase();
    const searchMatch = !q || `${tour.title} ${tour.city} ${tour.category} ${tour.subtitle}`.toLowerCase().includes(q);
    return categoryMatch && searchMatch;
  }), [activeCategory, search]);

  const openBooking = (tour) => {
    setSelectedTour(tour);
    setSubmitted(false);
  };

  const toggleSaved = (id) => setSaved(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  const submitBooking = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="site-shell">
      <div className="announcement"><span className="announcement-dot" /> LOCAL KNOWLEDGE. PERSONAL EXPERIENCES. <span className="announcement-link">Discover Brazil with us <ArrowRight size={13} /></span></div>
      <header className="header">
        <a className="brand" href="#home" aria-label="GL Tours home">
          <span className="brand-mark">GL<span>.</span></span>
          <span className="brand-copy">TOURS<small>RIO · BRAZIL</small></span>
        </a>
        <nav className={mobileMenu ? 'nav nav-open' : 'nav'}>
          <a href="#experiences" onClick={() => setMobileMenu(false)}>Experiences</a>
          <a href="#about" onClick={() => setMobileMenu(false)}>Our approach</a>
          <a href="#how-it-works" onClick={() => setMobileMenu(false)}>How it works</a>
          <a href="#faq" onClick={() => setMobileMenu(false)}>FAQ</a>
        </nav>
        <div className="header-actions">
          <a className="header-contact" href="#contact"><MessageCircle size={16} /> Talk to a local</a>
          <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" />
          <div className="hero-shade" />
          <div className="hero-content">
            <div className="eyebrow light"><span /> YOUR BRAZIL, MORE PERSONAL</div>
            <h1>See Brazil<br /><em>differently.</em></h1>
            <p className="hero-text">Go beyond the postcard. Meet local people, discover real stories and experience Rio with guides who know it by heart.</p>
            <div className="hero-buttons">
              <a className="button button-lime" href="#experiences">Explore experiences <ArrowDownRight size={17} /></a>
              <a className="button button-glass" href="#about">Get to know us</a>
            </div>
            <div className="hero-trust">
              <div className="avatar-stack"><span>G</span><span>L</span><span>R</span></div>
              <div><strong>Local guides, real connections</strong><small>Thoughtfully planned experiences in Brazil</small></div>
            </div>
          </div>
          <div className="hero-side-note"><span>01 / 05</span><i /> EXPERIENCES THAT STAY WITH YOU</div>
          <div className="hero-bottom-label"><MapPin size={14} /> RIO DE JANEIRO, BRAZIL</div>
        </section>

        <section className="trust-strip" aria-label="Our values">
          <div><ShieldCheck /><span><strong>Local knowledge</strong><small>See it with a local guide</small></span></div>
          <div><Heart /><span><strong>People first</strong><small>Respectful, personal experiences</small></span></div>
          <div><Globe2 /><span><strong>Made for travellers</strong><small>Clear information in English</small></span></div>
          <div><MessageCircle /><span><strong>Real support</strong><small>Questions before you book</small></span></div>
        </section>

        <section className="experiences section-wrap" id="experiences">
          <div className="section-heading">
            <div><div className="eyebrow"><span /> FIND YOUR EXPERIENCE</div><h2>Make your trip<br /><em>mean more.</em></h2></div>
            <p>From community culture to big views and coastal escapes, find an experience that fits the way you want to travel.</p>
          </div>

          <div className="explore-tools">
            <div className="category-tabs" role="tablist" aria-label="Filter experiences">
              {categories.map(cat => <button key={cat} className={activeCategory === cat ? 'category-tab active' : 'category-tab'} onClick={() => setActiveCategory(cat)}>{cat}</button>)}
            </div>
            <label className="search-box"><Compass size={17} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search experiences or places" /><ChevronDown size={15} /></label>
          </div>

          <div className="tour-grid">
            {visibleTours.map((tour, index) => <article className={`tour-card ${index === 0 ? 'featured-card' : ''}`} key={tour.id}>
              <div className="tour-image-wrap">
                <img src={tour.image} alt={tour.title} loading="lazy" />
                <span className="tour-tag">{tour.tag}</span>
                <button className={saved.includes(tour.id) ? 'save-tour saved' : 'save-tour'} aria-label={saved.includes(tour.id) ? 'Remove from saved tours' : 'Save tour'} onClick={() => toggleSaved(tour.id)}><Heart size={17} fill={saved.includes(tour.id) ? 'currentColor' : 'none'} /></button>
                <span className="tour-city"><MapPin size={13} /> {tour.city}</span>
              </div>
              <div className="tour-card-content">
                <div className="tour-meta"><span><Clock3 size={14} /> {tour.duration}</span><span><Users size={14} /> {tour.group}</span></div>
                <h3>{tour.title}</h3><p>{tour.subtitle}</p>
                <div className="tour-card-bottom"><div><small>FROM</small><strong>{money(tour.price)} <small>/ person*</small></strong></div><button className="round-arrow" aria-label={`View ${tour.title}`} onClick={() => openBooking(tour)}><ArrowRight size={19} /></button></div>
              </div>
            </article>)}
          </div>
          {visibleTours.length === 0 && <div className="empty-state">No experiences found. Try another search or category.</div>}
          <p className="price-note">*Displayed prices are illustrative starting prices for this demo. Final availability and pricing must be confirmed before payment.</p>
        </section>

        <section className="manifesto" id="about">
          <div className="manifesto-image"><img src="https://images.unsplash.com/photo-1544989164-31dc3c645987?auto=format&fit=crop&w=1400&q=85" alt="Rio de Janeiro neighbourhood and city view" loading="lazy" /><div className="image-stamp"><span>GL</span><small>LOCAL ROOTS<br />OPEN HORIZONS</small></div></div>
          <div className="manifesto-content">
            <div className="eyebrow"><span /> MORE THAN A TOUR</div>
            <h2>Travel with<br />a <em>human connection.</em></h2>
            <p>We believe the best way to discover a place is through the people who make it what it is. GL Tours grew from local roots in Rocinha into a wider vision: helping travellers experience the culture, landscapes and energy of Brazil in a more personal way.</p>
            <p>We aim to create experiences that are curious, welcoming and respectful — with honest information and local perspectives at every step.</p>
            <a className="text-link" href="#contact">Let’s plan your Brazil <ArrowRight size={17} /></a>
            <div className="manifesto-signature"><span className="signature-mark">GL.</span><span>LOCAL ROOTS. OPEN HORIZONS.</span></div>
          </div>
        </section>

        <section className="how-section section-wrap" id="how-it-works">
          <div className="section-heading centered"><div><div className="eyebrow"><span /> EASY FROM START TO FINISH</div><h2>Your trip, <em>your way.</em></h2></div><p>Clear details and a real point of contact, from your first question to the day of your experience.</p></div>
          <div className="steps-grid">
            <div className="step"><span className="step-number">01</span><div className="step-icon"><Compass /></div><h3>Explore</h3><p>Compare experiences, read what’s included and find the right fit for your trip.</p></div>
            <div className="step"><span className="step-number">02</span><div className="step-icon"><CalendarDays /></div><h3>Send a request</h3><p>Choose a date, group size and share any questions or special requests.</p></div>
            <div className="step"><span className="step-number">03</span><div className="step-icon"><MessageCircle /></div><h3>Confirm together</h3><p>We confirm availability, final pricing, meeting details and payment steps with you.</p></div>
          </div>
        </section>

        <section className="quote-section">
          <div className="quote-mark">“</div><p>Come as a visitor.<br /><em>Leave with a story.</em></p><span>GL TOURS · BRAZIL</span>
        </section>

        <section className="faq-section section-wrap" id="faq">
          <div className="faq-intro"><div className="eyebrow"><span /> GOOD TO KNOW</div><h2>Questions?<br /><em>We’re here.</em></h2><p>Everything should feel clear before you book. If you can’t find your answer, send us a message.</p><a className="text-link" href="#contact">Ask us anything <ArrowRight size={17} /></a></div>
          <div className="faq-list">
            <details><summary>Are the tours private or shared?<ChevronDown /></summary><p>It depends on the experience. Each tour listing describes the typical group format. Ask us if you prefer a private experience.</p></details>
            <details><summary>How do I know the final price?<ChevronDown /></summary><p>Prices shown on this starter website are examples. Before any payment, we will confirm your date, group size, inclusions and final price in writing.</p></details>
            <details><summary>Where do we meet?<ChevronDown /></summary><p>The meeting point depends on the tour. The Rocinha example starts at São Conrado Metro Station near the Rocinha exit. Other details are confirmed before booking.</p></details>
            <details><summary>What if I need to change my plans?<ChevronDown /></summary><p>Cancellation and rescheduling terms should be shared with you before payment. Ask us for the policy that applies to your selected experience.</p></details>
            <details><summary>Can you help plan a custom trip?<ChevronDown /></summary><p>Yes. Share your dates, interests and group size and we can discuss a personalised itinerary around Rio and other Brazilian destinations.</p></details>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div><div className="eyebrow light"><span /> YOUR BRAZIL STORY STARTS HERE</div><h2>Have something<br /><em>in mind?</em></h2><p>Tell us what you’d love to experience. We’ll help you find the right way to explore Brazil.</p></div>
          <div className="contact-card"><span className="contact-card-icon"><MessageCircle /></span><h3>Talk to a local</h3><p>Questions about a tour, dates or a custom plan? Get in touch before you book.</p><a className="button button-lime full" href="https://wa.me/" target="_blank" rel="noreferrer">Message us on WhatsApp <ArrowRight size={17} /></a><small>Update the WhatsApp link with your business number before launch.</small></div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">GL<span>.</span></span><span className="brand-copy">TOURS<small>RIO · BRAZIL</small></span></a>
        <p>Local roots. Open horizons.</p>
        <div className="footer-links"><a href="#experiences">Experiences</a><a href="#about">Our approach</a><a href="#faq">FAQ</a><a href="#contact">Contact</a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} GL Tours. All rights reserved.</span><span>Made for meaningful travel in Brazil.</span></div>
      </footer>

      {selectedTour && <div className="modal-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) setSelectedTour(null); }}>
        <div className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
          <button className="modal-close" onClick={() => setSelectedTour(null)} aria-label="Close booking form"><X /></button>
          {!submitted ? <>
            <div className="modal-image"><img src={selectedTour.image} alt="" /><span>{selectedTour.tag}</span></div>
            <div className="modal-body">
              <div className="eyebrow"><span /> EXPERIENCE REQUEST</div><h2 id="booking-title">{selectedTour.title}</h2><p className="modal-description">{selectedTour.description}</p>
              <div className="modal-facts"><span><Clock3 size={15} /> {selectedTour.duration}</span><span><MapPin size={15} /> {selectedTour.city}</span><span><Users size={15} /> {selectedTour.group}</span></div>
              <h4>What’s included (example)</h4><ul className="includes-list">{selectedTour.includes.map(item => <li key={item}><Check size={15} /> {item}</li>)}</ul>
              <div className="meeting-note"><MapPin size={16} /><span><strong>Meeting point</strong>{selectedTour.meeting}</span></div>
              <form onSubmit={submitBooking} className="booking-form">
                <div className="form-row"><label>Preferred date<input type="date" required min={new Date().toISOString().split('T')[0]} /></label><label>Guests<select defaultValue="2" required><option value="1">1 guest</option><option value="2">2 guests</option><option value="3">3 guests</option><option value="4">4 guests</option><option value="5+">5+ guests</option></select></label></div>
                <label>Your name<input type="text" placeholder="Full name" required /></label>
                <div className="form-row"><label>Email address<input type="email" placeholder="you@example.com" required /></label><label>WhatsApp (optional)<input type="tel" placeholder="+55 ..." /></label></div>
                <label>Anything we should know? <textarea placeholder="Questions, preferences, hotel area, accessibility needs..." rows="3" /></label>
                <div className="price-summary"><span>Illustrative starting price</span><strong>{money(selectedTour.price)} <small>/ person</small></strong></div>
                <p className="form-disclaimer">This demo form does not send or store your request and does not take payment. Availability and final price must be confirmed.</p>
                <button className="button button-dark full" type="submit">Preview booking request <ArrowRight size={17} /></button>
              </form>
            </div>
          </> : <div className="success-state"><div className="success-icon"><Check /></div><div className="eyebrow"><span /> REQUEST PREVIEW</div><h2>One step closer<br /><em>to Brazil.</em></h2><p>This is a front-end demonstration. Your information has not been sent. To accept real bookings, we’ll connect this form to a secure backend and email/booking service.</p><button className="button button-dark full" onClick={() => setSelectedTour(null)}>Back to experiences</button></div>}
        </div>
      </div>}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
