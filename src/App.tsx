import { useState } from "react";

const A = "https://ext.same-assets.com/2320272534/";
const original = "https://blueelephant.com";

const Arrow = () => <span className="arrow">↗</span>;

function LinkButton({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <a className={`be-button${light ? " light" : ""}`} href={original}><span>{children}</span><Arrow /></a>;
}

const locations = [
  { name: "SATHORN", description: "Experience Thai Heritage Cuisine in a priceless historical setting", link: "Blue Elephant Bangkok Sathorn", image: "1964830208.webp" },
  { name: "SUKHUMVIT", description: "Discover Blue Elephant Sukhumvit Restaurant", link: "Blue Elephant Bangkok Sukhumvit", image: "2015693414.webp" },
  { name: "PHUKET", description: "Savor new and traditionally ancient Phuketian flavors", link: "Blue Elephant Phuket", image: "3326368829.webp" },
];

const schools = [
  { city: "Bangkok Sathorn", image: "965830809.webp", text: "Master authentic Thai cuisine in the heart of Sathorn, Bangkok with expert chefs at Blue Elephant Cooking School. A perfect blend of learning and cultural immersion!" },
  { city: "Bangkok Sukhumvit", image: "3920337406.webp", text: "Learn heritage Thai cuisine at Blue Elephant Sukhumvit Cooking School, set in an 80-year-old Thai wooden house and lush garden oasis in Sukhumvit 13." },
  { city: "Phuket", image: "1405406716.webp", text: "Create iconic Thai dishes in a historic Phuket mansion with Blue Elephant's master chefs. A hands-on culinary experience like no other!" },
];

const products = [
  { title: "Curry Pastes", sub: "Blue Elephant Thai Curry Pastes", image: "1490350593.webp", color: "paste" },
  { title: "Cooking Sets", sub: "Blue Elephant Thai Cooking Sets", image: "4011931671.webp", color: "sets" },
  { title: "Curry Sauces", sub: "Blue Elephant Thai Curry Sauces", image: "239529099.webp", color: "sauces" },
];

const details = [
  { city: "Bangkok Sathorn", blurb: "Experience the uniqueness of Thai Heritage Cuisine in the heart of Bangkok", address: "41 South Sathorn Road, BTS Surasak, Bangkok 10120", hours: <>Mon–Sun<br />Lunch: 11.30 AM – 02.30 PM<br />Dinner: 05.30 PM – 10.00 PM</>, phone: "+66 (0)2 673 9353 – 8", email: "bkksales@blueelephant.com" },
  { city: "Bangkok Sukhumvit", blurb: "Blue Elephant Thai Heritage Restaurant", address: "27 Sukhumvit 13, Khlong Toei Nuea, Bangkok 10110, Thailand", hours: <>Mon–Sun: 5:30PM – 10:00PM<br />Lunch Temporarily Closed</>, phone: "+66 (0)21 159 885", email: "sukhumvit@blueelephant.com" },
  { city: "Phuket", blurb: "Sino-Portuguese architecture. Blue Elephant Phuket resides in one of the island's most striking palaces.", address: "96 Krabi, Tambon Talat Nuea, Amphoe Mueang Phuket, Phuket 83000", hours: <>Mon–Sun: 9AM – 10:30PM</>, phone: "+66 (0)76 354 355", email: "phuketsales@blueelephant.com" },
  { city: "Malta", blurb: "Captures the sights, scents, and flavors of Thailand in a lush oasis.", address: "Hilton Malta Portomaso, St. Julian's, Malta", hours: <>Mon–Sun: 7:00PM – 10:30PM</>, phone: "+356 21 383 383", email: "malta@blueelephant.com" },
  { city: "Copenhagen", blurb: "Royal Thai Cuisine in Denmark. An outstanding setting framed by exotic flowers.", address: "Radisson Blu Scandinavia Hotel, Amager Boulevard 70, Copenhagen", hours: <>Mon–Thu: 5–11PM<br />Fri–Sat: 6PM–12AM</>, phone: "+45 33 96 59 70", email: "copenhagen@blueelephant.com" },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLocation, setActiveLocation] = useState(0);

  return (
    <main>
      <header className="topbar">
        <a href={original} className="brand"><img src={`${A}4215121459.webp`} alt="Blue Elephant" /></a>
        <nav className="quick-links" aria-label="Quick links">
          <a href={`${original}/restaurants`}>Book a table</a>
          <a href={`${original}/menu`}>Menu</a>
          <a href={`${original}/cart`} className="cart">0</a>
          <button type="button" className="menu-trigger" onClick={() => setMenuOpen(true)}><i /><i />Menu</button>
        </nav>
      </header>

      <div className={`drawer ${menuOpen ? "open" : ""}`}>
        <button className="drawer-close" onClick={() => setMenuOpen(false)} type="button" aria-label="Close menu">×</button>
        <img src={`${A}4215121459.webp`} alt="Blue Elephant" />
        <nav>{["Home", "Restaurants", "Cooking School", "Events & Banqueting", "Products", "About Us", "Blog", "Beyond B.E."].map((item, i) => <a key={item} href={original}><small>0{i + 1}</small>{item}<Arrow /></a>)}</nav>
      </div>
      {menuOpen && <button aria-label="Close menu" className="drawer-shade" type="button" onClick={() => setMenuOpen(false)} />}

      <section className="hero">
        <video autoPlay muted loop playsInline poster={`${A}1359691563.webp`}>
          <source src={`${A}2833466605.webm`} type="video/webm" />
        </video>
        <div className="hero-shade" />
        <div className="hero-mark">
          <img src={`${A}4215121459.webp`} alt="Blue Elephant logo" />
          <h1>Heritage Thai Restaurant<br />&amp; Cooking School</h1>
        </div>
        <a href="#heritage" className="scroll">SCROLL <span>↓</span></a>
      </section>

      <section className="heritage paper" id="heritage">
        <div className="eyebrow">BLUE ELEPHANT · SINCE 1980</div>
        <div className="heritage-grid">
          <h2>THAI HERITAGE<br />CUISINE</h2>
          <div><p className="lead">Since 1980, Blue Elephant has been a symbol of authentic Thai gastronomy. Founded by Master Chef Nooror, the restaurants showcase a menu that celebrates Thailand's rich culinary heritage.</p><div className="button-row"><LinkButton>Book a table</LinkButton><LinkButton>Menu</LinkButton></div></div>
        </div>
      </section>

      <section className="location-showcase">
        {locations.map((loc) => <article className="location-card" key={loc.name} style={{ backgroundImage: `linear-gradient(180deg,transparent 36%,rgba(3,10,28,.88)),url(${A}${loc.image})` }}>
          <span className="location-index">0{locations.indexOf(loc) + 1}</span>
          <div><h3>{loc.name}</h3><p>{loc.description}</p><a href={original}>{loc.link}<Arrow /></a></div>
        </article>)}
      </section>

      <section className="chef paper">
        <div className="chef-photo"><img src={`${A}631760150.webp`} alt="Master Chef Nooror" /><span className="vertical-type">CULINARY AMBASSADOR</span></div>
        <div className="chef-copy"><p className="script">Master Chef Nooror</p><div className="eyebrow">THE LADY CHEF BEHIND THE CONCEPT</div><h2>Tradition carried<br />across generations.</h2><p>Nooror Somany Steppe is the driving force behind Blue Elephant's success. As an ambassador of Thai Heritage Cuisine and culture, she passionately brings its traditions to people around the globe.</p><img className="award" src={`${A}876592671.webp`} alt="Blue Elephant Awards" /><LinkButton>About Master Chef Nooror</LinkButton></div>
      </section>

      <section className="schools navy">
        <div className="section-intro"><div><div className="eyebrow">BLUE ELEPHANT COOKING SCHOOLS</div><h2>Learn the Secret Recipes<br />of Chef Nooror</h2></div><div><p>Step into the world of Thai Heritage Cuisine with Blue Elephant's cooking classes. Guided by Chef Nooror and her expert team, you'll learn to prepare exquisite dishes while uncovering the secrets and traditions behind them.</p><LinkButton light>Book a class</LinkButton></div></div>
        <div className="school-grid">{schools.map((school, i) => <article key={school.city}><div className="school-image"><img src={`${A}${school.image}`} alt={`${school.city} cooking school`} /><span>0{i + 1}</span></div><h3>{school.city}<br />Cooking School</h3><p>{school.text}</p><a href={original}>Book a class in {school.city.replace("Bangkok ", "")}<Arrow /></a></article>)}</div>
      </section>

      <section className="sukhumvit">
        <div className="dish-collage"><img src={`${A}4080104345.webp`} alt="Blue Elephant menu" /><img src={`${A}3831565202.webp`} alt="Thai dish" /></div>
        <div className="sukhumvit-copy"><div className="eyebrow">BLUE ELEPHANT BANGKOK SUKHUMVIT</div><h2>The Newest Destination<br />for Thai Heritage Cuisine</h2><p>Explore the newest chapter of Blue Elephant's legacy at Sukhumvit. Nestled in a serene garden on bustling Sukhumvit 13, it offers a tranquil escape where you can savor the authentic Thai heritage cuisine that defines Blue Elephant's tradition.</p><div className="button-row"><LinkButton>Book a table</LinkButton><LinkButton>Menu</LinkButton></div></div>
      </section>

      <section className="products paper">
        <div className="products-heading"><div><div className="eyebrow">FROM OUR KITCHEN TO YOURS</div><h2>Blue Elephant<br />Products</h2></div><p>Cook like a Thai Chef at Home with the Blue Elephant Thai Premium range of products. <strong>100% Made in Thailand &amp; All-Natural.</strong></p></div>
        <div className="product-grid">{products.map((p) => <a href={original} className={`product ${p.color}`} key={p.title}><span className="product-arrow">↗</span><img src={`${A}${p.image}`} alt={p.title} /><div><h3>{p.title}</h3><p>{p.sub}</p></div></a>)}</div>
        <div className="center"><LinkButton>Explore products</LinkButton></div>
      </section>

      <section className="beyond navy">
        <div className="beyond-word"><span>Beyond</span><strong>Blue Elephant</strong></div>
        <div className="brasserie"><img src={`${A}1333176786.webp`} alt="Thai Brasserie" /><div><div className="eyebrow">BEYOND B.E.</div><h2>Thai Brasserie</h2><p>Contemporary Thai flavors, built upon the heritage and passion of Blue Elephant.</p><a href="https://thai-brasserie.com">Discover Thai Brasserie <Arrow /></a></div></div>
      </section>

      <section className="events paper">
        <div className="event-copy"><div className="eyebrow">EVENT MANAGEMENT SPECIALIST</div><h2>Events &amp; Catering<br />at Blue Elephant</h2><p>Blue Elephant is your go-to partner for creating unforgettable events. Whether it's a special occasion or a business event, we bring the elegance of authentic Thai cuisine and expert event management to make your celebration truly extraordinary.</p><LinkButton>Explore Our Event</LinkButton></div>
        <div className="event-images"><img src={`${A}2382256903.webp`} alt="Blue Elephant event table" /><img src={`${A}140599761.webp`} alt="Blue Elephant event" /></div>
      </section>

      <section className="guests navy"><div className="eyebrow">TESTIMONIALS</div><h2>Hear from Our Happy Guests</h2><div className="quote-mark">"</div><blockquote>The food, the setting and the warmth of the team made our evening truly unforgettable. An exceptional journey through the finest flavors of Thailand.</blockquote><div className="reviewer"><img src={`${A}2601789680.jpeg`} alt="Happy Blue Elephant guests" /><div><strong>OUR GUESTS</strong><span>Bangkok, Thailand</span></div></div></section>

      <section className="split-cta"><a href={original} style={{ backgroundImage: `linear-gradient(#0004,#0008),url(${A}1515348245.webp)` }}><span>DISCOVER</span><h2>Experience Thai Flavors<br />with Blue Elephant Recipes</h2><Arrow /></a><a href={original} style={{ backgroundImage: `linear-gradient(#0003,#0008),url(${A}3342290609.webp)` }}><span>EXPLORE</span><h2>Shop the Authentic<br />Blue Elephant Product</h2><Arrow /></a></section>

      <section className="contact paper">
        <div className="tabs" role="tablist">{details.map((d, i) => <button role="tab" aria-selected={i === activeLocation} type="button" onClick={() => setActiveLocation(i)} key={d.city}>{d.city.replace("Bangkok ", "")}</button>)}</div>
        <div className="contact-content"><div><div className="eyebrow">OUR RESTAURANTS</div><h2>{details[activeLocation].city}</h2><p>{details[activeLocation].blurb}</p><div className="button-row"><LinkButton>Book a table</LinkButton><LinkButton>Menu</LinkButton></div></div><div className="info-grid"><div><b>LOCATION</b><p>{details[activeLocation].address}</p></div><div><b>OPENING HOURS</b><p>{details[activeLocation].hours}</p></div><div><b>TELEPHONE</b><p>{details[activeLocation].phone}</p></div><div><b>EMAIL</b><p>{details[activeLocation].email}</p></div></div></div>
      </section>

      <footer className="footer navy">
        <div className="footer-top"><img src={`${A}4215121459.webp`} alt="Blue Elephant" /><div className="newsletter"><span>Sign up for our newsletter!</span><p>Stay updated on our latest products, promotions, and events.</p><form><input type="email" placeholder="Email address" aria-label="Email address" /><button type="submit">SUBSCRIBE ↗</button></form></div></div>
        <div className="footer-links"><div><b>Restaurant</b><a href={original}>Sathorn</a><a href={original}>Sukhumvit</a><a href={original}>Phuket</a><a href={original}>Malta</a><a href={original}>Copenhagen</a></div><div><b>Cooking School</b><a href={original}>Bangkok Sathorn</a><a href={original}>Bangkok Sukhumvit</a><a href={original}>Phuket</a></div><div><b>Blue Elephant</b><a href={original}>Our Story</a><a href={original}>Events</a><a href={original}>Products</a><a href={original}>Recipes</a><a href={original}>Blog</a></div><div><b>Policy and Information</b><a href={original}>Cancellation and Return Policy</a><a href={original}>Privacy Policy</a><a href={original}>Terms and Conditions</a></div></div>
        <div className="copyright"><span>© 2026 Blue Elephant. All Rights Reserved</span><span>EN &nbsp; TH &nbsp; FR &nbsp; ZH</span><span>Facebook &nbsp; Instagram &nbsp; YouTube</span></div>
      </footer>
    </main>
  );
}

export default App;
