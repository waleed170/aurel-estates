import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BedDouble, Bath, Bookmark,
  Check, ChevronDown, Compass, Globe2, Heart, Home, Instagram,
  MapPin, Menu, Search, SlidersHorizontal, Sparkles, X
} from "lucide-react";
import "./styles.css";

const properties = [
  {
    id: 1, title: "Villa Serein", location: "Amalfi Coast, Italy", country: "Italy",
    price: 4850000, type: "Villa", beds: 5, baths: 4, area: "420 m²",
    tag: "Featured residence", image: "photo-1613490493576-7fde63acd811",
    description: "A quiet expression of Mediterranean living, Villa Serein pairs timeless stonework with open, light-filled interiors and uninterrupted sea views.",
    features: ["Infinity pool", "Sea views", "Private garden", "Outdoor kitchen"]
  },
  {
    id: 2, title: "The Glass House", location: "Palm Jumeirah, Dubai", country: "UAE",
    price: 7200000, type: "House", beds: 6, baths: 7, area: "680 m²",
    tag: "New to market", image: "photo-1600607687939-ce8a6c25118c",
    description: "An architectural statement where expansive glazing, sculptural lines and carefully framed views create a seamless connection to the outdoors.",
    features: ["Private beach", "Smart home", "Cinema room", "Guest suite"]
  },
  {
    id: 3, title: "Casa del Bosco", location: "Tuscany, Italy", country: "Italy",
    price: 2950000, type: "Villa", beds: 4, baths: 3, area: "350 m²",
    tag: "Private collection", image: "photo-1600210492486-724fe5c67fb0",
    description: "Set among rolling Tuscan hills, this restored country home blends authentic character with understated contemporary comfort.",
    features: ["Olive grove", "Wine cellar", "Guest cottage", "Heated pool"]
  },
  {
    id: 4, title: "Azure Penthouse", location: "Monaco, Monaco", country: "Monaco",
    price: 8900000, type: "Penthouse", beds: 3, baths: 3, area: "290 m²",
    tag: "Rare opportunity", image: "photo-1600607687920-4e2a09cf159d",
    description: "A refined city retreat with a generous terrace, panoramic coastline views and a palette of natural stone and warm oak.",
    features: ["Panoramic terrace", "Concierge", "Private lift", "Parking"]
  },
  {
    id: 5, title: "Kita Residence", location: "Kyoto, Japan", country: "Japan",
    price: 2150000, type: "House", beds: 3, baths: 2, area: "240 m²",
    tag: "Design-led living", image: "photo-1600566753086-00f18fb6b3ea",
    description: "A contemporary interpretation of the traditional machiya, designed around stillness, natural materials and a secluded courtyard.",
    features: ["Zen courtyard", "Hinoki bath", "Garden studio", "Quiet lane"]
  },
  {
    id: 6, title: "Ocean House", location: "Malibu, California", country: "USA",
    price: 6400000, type: "House", beds: 4, baths: 5, area: "510 m²",
    tag: "Coastal living", image: "photo-1600607687644-c7171b42498f",
    description: "A coastal sanctuary shaped by the horizon, with generous entertaining spaces and a direct relationship to the Pacific.",
    features: ["Ocean frontage", "Deck terrace", "Wellness suite", "Guest wing"]
  }
];

const money = (n) => "$" + n.toLocaleString("en-US");
const imageUrl = (id, w = 1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;

function App() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All properties");
  const [sort, setSort] = useState("Featured");
  const [saved, setSaved] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showSaved, setShowSaved] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [inquiry, setInquiry] = useState(false);
  const [sent, setSent] = useState(false);

  const filtered = useMemo(() => {
    let list = properties.filter(p =>
      (type === "All properties" || p.type === type) &&
      (!showSaved || saved.includes(p.id)) &&
      `${p.title} ${p.location} ${p.country}`.toLowerCase().includes(query.toLowerCase())
    );
    if (sort === "Price: low to high") list = [...list].sort((a,b) => a.price-b.price);
    if (sort === "Price: high to low") list = [...list].sort((a,b) => b.price-a.price);
    return list;
  }, [query, type, sort, showSaved, saved]);

  const toggleSaved = (id) => setSaved(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id]);
  const scrollToHomes = () => document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="site-shell">
      <div className="announcement">A considered collection of exceptional homes <span>—</span> Discover the extraordinary <ArrowUpRight size={13}/></div>
      <header className="header">
        <a className="brand" href="#" aria-label="Aurel Estates home">
          <span className="brand-mark">A.</span>
          <span className="brand-name">AUREL <small>ESTATES</small></span>
        </a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#collection" onClick={() => setMenuOpen(false)}>Properties</a>
          <a href="#destinations" onClick={() => setMenuOpen(false)}>Destinations</a>
          <a href="#philosophy" onClick={() => setMenuOpen(false)}>Our philosophy</a>
        </nav>
        <div className="header-actions">
          <button className="saved-link" onClick={() => { setShowSaved(!showSaved); scrollToHomes(); }} aria-label="Show saved properties">
            <Heart size={16} fill={showSaved ? "currentColor" : "none"}/> <span>Saved</span><b>{saved.length}</b>
          </button>
          <button className="contact-btn" onClick={() => setInquiry(true)}>Enquire <ArrowUpRight size={15}/></button>
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <main>
        <section className="hero">
          <img className="hero-image" src={imageUrl("photo-1600607687939-ce8a6c25118c", 2200)} alt="Contemporary luxury residence framed by landscaped gardens"/>
          <div className="hero-shade"></div>
          <div className="hero-content">
            <div className="eyebrow light"><span></span> THE ART OF LIVING WELL</div>
            <h1>Find your place<br/><em>in the world.</em></h1>
            <p>Exceptional homes. Extraordinary destinations.<br className="desktop-break"/> A more considered way to discover property.</p>
            <button className="hero-cta" onClick={scrollToHomes}>Explore the collection <ArrowDown size={16}/></button>
          </div>
          <div className="hero-note"><span>01 / 06</span><i></i><span>Curated residences worldwide</span></div>
          <div className="hero-vertical">AUREL ESTATES&nbsp; / &nbsp;GLOBAL PROPERTY</div>
        </section>

        <section className="intro section-wrap" id="philosophy">
          <div className="eyebrow"><span></span> A DIFFERENT PERSPECTIVE</div>
          <div className="intro-grid">
            <h2>More than a property.<br/><em>A sense of belonging.</em></h2>
            <div className="intro-copy">
              <p>We believe the right home is about more than an address. It is a feeling, a rhythm, a way of seeing the world. Our collection brings together remarkable places for the lives lived within them.</p>
              <a href="#collection" className="text-link">Discover our approach <ArrowUpRight size={15}/></a>
            </div>
          </div>
        </section>

        <section className="collection section-wrap" id="collection">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span></span> THE AUREL COLLECTION</div>
              <h2>{showSaved ? "Your saved places." : "Considered living."}</h2>
              <p>{showSaved ? "The residences you have kept close." : "Distinctive residences, selected for their character."}</p>
            </div>
            <div className="collection-count"><strong>{String(filtered.length).padStart(2,"0")}</strong><span>RESIDENCES</span></div>
          </div>

          <div className="filter-bar">
            <div className="search-box"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by destination or residence" aria-label="Search properties"/></div>
            <div className="filter-controls">
              <label><SlidersHorizontal size={15}/><select value={type} onChange={e => setType(e.target.value)} aria-label="Filter by property type"><option>All properties</option><option>Villa</option><option>House</option><option>Penthouse</option></select><ChevronDown size={13}/></label>
              <label className="sort-label"><select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort properties"><option>Featured</option><option>Price: low to high</option><option>Price: high to low</option></select><ChevronDown size={13}/></label>
              {showSaved && <button className="clear-filter" onClick={() => setShowSaved(false)}>Clear saved view <X size={13}/></button>}
            </div>
          </div>

          {filtered.length ? <div className="property-grid">
            {filtered.map((p, i) => <article className="property-card" key={p.id}>
              <div className="property-photo" onClick={() => setSelected(p)} role="button" tabIndex="0" onKeyDown={e => e.key === "Enter" && setSelected(p)}>
                <img src={imageUrl(p.image, 900)} alt={p.title}/>
                <span className="property-tag">{p.tag}</span>
                <button className={"save-btn " + (saved.includes(p.id) ? "is-saved" : "")} onClick={e => {e.stopPropagation(); toggleSaved(p.id);}} aria-label={saved.includes(p.id) ? "Remove saved property" : "Save property"}><Bookmark size={17} fill={saved.includes(p.id) ? "currentColor" : "none"}/></button>
                <span className="photo-index">0{i+1}</span>
              </div>
              <div className="property-info">
                <div className="property-topline"><span>{p.type.toUpperCase()}</span><span>{p.area}</span></div>
                <h3>{p.title}</h3>
                <div className="property-location"><MapPin size={13}/>{p.location}</div>
                <div className="property-bottom"><strong>{money(p.price)}</strong><button onClick={() => setSelected(p)}>View residence <ArrowUpRight size={14}/></button></div>
                <div className="property-specs"><span><BedDouble size={15}/>{p.beds} beds</span><span><Bath size={15}/>{p.baths} baths</span><span><Home size={14}/>{p.area}</span></div>
              </div>
            </article>)}
          </div> : <div className="empty-state"><Compass size={30}/><h3>No residences found</h3><p>Try another destination or adjust your filters.</p><button onClick={() => {setQuery("");setType("All properties");setShowSaved(false);}}>Reset search</button></div>}
          <div className="collection-foot"><span>SHOWING {filtered.length} OF {properties.length} SELECTED RESIDENCES</span><span>NEW PLACES, DISCOVERED OFTEN <ArrowUpRight size={13}/></span></div>
        </section>

        <section className="destination-section" id="destinations">
          <div className="section-wrap destination-inner">
            <div className="eyebrow light"><span></span> PLACES WITH A POINT OF VIEW</div>
            <div className="destination-heading"><h2>The world,<br/><em>beautifully lived.</em></h2><p>From the quiet shores of the Mediterranean to the energy of the world's great cities, find a setting that feels like yours.</p></div>
            <div className="destination-grid">
              <button className="destination-card destination-large" onClick={() => {setQuery("Italy");scrollToHomes();}}>
                <img src={imageUrl("photo-1516483638261-f4dbaf036963", 1100)} alt="Italian coastal village"/><span>01 / EUROPE</span><strong>Italian Riviera <ArrowUpRight size={17}/></strong>
              </button>
              <button className="destination-card" onClick={() => {setQuery("Dubai");scrollToHomes();}}>
                <img src={imageUrl("photo-1512453979798-5ea266f8880c", 800)} alt="Dubai skyline"/><span>02 / MIDDLE EAST</span><strong>Dubai <ArrowUpRight size={17}/></strong>
              </button>
              <button className="destination-card" onClick={() => {setQuery("Japan");scrollToHomes();}}>
                <img src={imageUrl("photo-1493976040374-85c8e12f0c0e", 800)} alt="Kyoto traditional streets"/><span>03 / ASIA PACIFIC</span><strong>Kyoto <ArrowUpRight size={17}/></strong>
              </button>
            </div>
          </div>
        </section>

        <section className="manifesto section-wrap">
          <div className="manifesto-mark">A.</div>
          <div className="eyebrow"><span></span> THE AUREL POINT OF VIEW</div>
          <h2>Good living is<br/><em>deeply personal.</em></h2>
          <p>We look beyond the obvious to find places with a story, a soul and the rare ability to feel like they were always meant for you.</p>
          <button className="dark-cta" onClick={() => setInquiry(true)}>Begin a conversation <ArrowUpRight size={15}/></button>
        </section>

        <section className="newsletter">
          <div className="newsletter-inner">
            <div><div className="eyebrow light"><span></span> A NOTE FROM AUREL</div><h2>A more beautiful<br/><em>point of view.</em></h2><p>Occasional discoveries, considered perspectives and exceptional addresses.</p></div>
            <form onSubmit={e => {e.preventDefault(); alert("Thank you. Newsletter sign-up is a demo in this frontend.");}}><label htmlFor="email">YOUR EMAIL ADDRESS</label><div className="email-row"><input id="email" type="email" placeholder="name@example.com" required/><button aria-label="Subscribe"><ArrowRight/></button></div><small>By subscribing, you agree to receive occasional updates from Aurel Estates.</small></form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-top"><a className="brand brand-footer" href="#"><span className="brand-mark">A.</span><span className="brand-name">AUREL <small>ESTATES</small></span></a><p>Exceptional homes.<br/>A world of possibility.</p><div className="footer-social"><a href="#collection" aria-label="Instagram"><Instagram size={17}/></a><a href="#collection" aria-label="Explore properties"><Globe2 size={17}/></a></div></div>
        <div className="footer-bottom"><span>© 2026 AUREL ESTATES. ALL RIGHTS RESERVED.</span><span>AN EXPRESSION OF PLACE & POSSIBILITY</span><a href="#top">BACK TO TOP ↑</a></div>
      </footer>

      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="property-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close"><X/></button>
        <img className="modal-image" src={imageUrl(selected.image, 1400)} alt={selected.title}/>
        <div className="modal-body"><div className="eyebrow"><span></span> {selected.tag.toUpperCase()}</div><h2>{selected.title}</h2><div className="property-location"><MapPin size={14}/>{selected.location}</div><strong className="modal-price">{money(selected.price)}</strong><p>{selected.description}</p><div className="modal-specs"><span><BedDouble/>{selected.beds} bedrooms</span><span><Bath/>{selected.baths} bathrooms</span><span><Home/>{selected.area}</span></div><h4>Residence highlights</h4><div className="feature-list">{selected.features.map(f => <span key={f}><Check size={14}/>{f}</span>)}</div><button className="dark-cta" onClick={() => {setSelected(null);setInquiry(true);}}>Enquire about this residence <ArrowUpRight size={15}/></button></div>
      </div></div>}

      {inquiry && <div className="modal-backdrop" onClick={() => {setInquiry(false);setSent(false);}}><div className="inquiry-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={() => {setInquiry(false);setSent(false);}} aria-label="Close"><X/></button>
        {!sent ? <><div className="eyebrow"><span></span> LET'S BEGIN</div><h2>A conversation<br/><em>starts here.</em></h2><p>Tell us a little about what you're looking for. Our team will be in touch.</p><form onSubmit={e => {e.preventDefault();setSent(true);}}><label>YOUR NAME<input required placeholder="Full name"/></label><label>EMAIL ADDRESS<input type="email" required placeholder="name@example.com"/></label><label>WHAT ARE YOU LOOKING FOR?<select defaultValue=""><option value="" disabled>Select an interest</option><option>Buying a residence</option><option>Selling a property</option><option>Property advisory</option><option>Something else</option></select></label><label>YOUR NOTE<textarea rows="3" placeholder="Share a little about your plans..."/></label><button className="dark-cta" type="submit">Send enquiry <ArrowUpRight size={15}/></button></form></> : <div className="success-state"><span><Check size={24}/></span><h2>Thank you.</h2><p>Your enquiry has been recorded in this demo experience. A live website would securely send it to the Aurel team.</p><button className="dark-cta" onClick={() => {setInquiry(false);setSent(false);}}>Close</button></div>}
      </div></div>}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App/>);
