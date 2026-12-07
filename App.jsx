import React, { useMemo, useState } from 'react';

const stalls = [
  { id: 1, name: 'Gerai Selera Kampus', category: 'Local favourites', time: '7:00 AM – 8:00 PM', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=85', description: 'Hidangan nasi dan lauk panas setiap hari.' },
  { id: 2, name: 'Western Corner', category: 'Western food', time: '10:00 AM – 8:30 PM', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1000&q=85', description: 'Burger, chicken chop dan makanan western.' },
  { id: 3, name: 'Beverage & Dessert', category: 'Drinks & treats', time: '8:00 AM – 9:00 PM', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1000&q=85', description: 'Minuman sejuk dan pencuci mulut.' },
];

const menus = {
  1: { food: [
    { id: 'f1', name: 'Nasi Goreng Ayam', price: 7, available: true, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80' },
    { id: 'f2', name: 'Nasi Ayam', price: 8, available: true, image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80' },
    { id: 'f3', name: 'Mee Goreng', price: 6, available: false, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80' },
  ], drinks: [
    { id: 'd1', name: 'Teh Ais', price: 2.5, available: true, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80' },
    { id: 'd2', name: 'Milo Ais', price: 3, available: true, image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80' },
  ]},
  2: { food: [
    { id: 'f4', name: 'Chicken Chop', price: 12, available: true, image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=600&q=80' },
    { id: 'f5', name: 'Classic Burger', price: 8, available: true, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80' },
  ], drinks: [{ id: 'd3', name: 'Lemon Tea', price: 3, available: true, image: 'https://images.unsplash.com/photo-1513558161293-cde861d3e3f9?auto=format&fit=crop&w=600&q=80' }]},
  3: { food: [{ id: 'f6', name: 'Waffle', price: 5, available: true, image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=600&q=80' }], drinks: [
    { id: 'd4', name: 'Iced Chocolate', price: 4, available: true, image: 'https://images.unsplash.com/photo-1542990253-0b8be9b9e7a5?auto=format&fit=crop&w=600&q=80' },
    { id: 'd5', name: 'Fresh Orange Juice', price: 4, available: false, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600&q=80' },
  ]},
};

const money = (n) => `RM ${n.toFixed(2)}`;

function App() {
  const [page, setPage] = useState('home');
  const [authMode, setAuthMode] = useState('register');
  const [selectedStall, setSelectedStall] = useState(stalls[0]);
  const [cart, setCart] = useState([]);
  const [notice, setNotice] = useState('');
  const [activeCategory, setActiveCategory] = useState('food');

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const addToCart = (item) => {
    setCart((current) => {
      const found = current.find((x) => x.id === item.id && x.stallId === selectedStall.id);
      if (found) return current.map((x) => x === found ? { ...x, quantity: x.quantity + 1 } : x);
      return [...current, { ...item, quantity: 1, stallId: selectedStall.id, stallName: selectedStall.name }];
    });
    setNotice(`${item.name} ditambah ke cart`);
    window.setTimeout(() => setNotice(''), 2200);
  };
  const updateQty = (id, change) => setCart((current) => current.map((x) => x.id === id ? { ...x, quantity: x.quantity + change } : x).filter((x) => x.quantity > 0));

  const openMenu = (stall) => { setSelectedStall(stall); setActiveCategory('food'); setPage('menu'); };
  const goHome = () => setPage('home');

  return <div className="app-shell">
    <header className="topbar">
      <button className="brand" onClick={goHome} aria-label="PKS Eats home"><span className="brand-mark">p</span><span>pks<span className="brand-blue">eats</span><small>POLITEKNIK KUCHING SARAWAK</small></span></button>
      <nav className="nav-links"><button onClick={goHome}>Home</button><button onClick={() => setPage('how')}>How to order</button><button onClick={() => setPage('stalls')}>Explore stalls</button></nav>
      <div className="nav-actions"><button className="text-button" onClick={() => {setAuthMode('login');setPage('auth')}}>Log in</button><button className="primary small" onClick={() => {setAuthMode('register');setPage('auth')}}>Register</button><button className="cart-button" onClick={() => setPage('cart')} aria-label="Shopping cart">Cart <span>{cartCount}</span></button></div>
    </header>

    <main>
      {page === 'home' && <section className="hero-wrap">
        <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot"/> CAMPUS FOOD, MADE SIMPLE</div><h1>Order your favourite food.<br/><span>Easy pickup.</span></h1><p>Skip the queue and the guesswork. Pre-order from your favourite campus stalls and collect your meal when it is ready.</p><div className="hero-buttons"><button className="primary" onClick={() => setPage('stalls')}>Order now <span>↗</span></button><button className="secondary" onClick={() => setPage('how')}>How to order <span>→</span></button></div><div className="hero-trust"><div className="avatar-stack"><i>🍜</i><i>🍔</i><i>🧋</i></div><span>Made for the PKS campus community</span></div></div>
        <div className="hero-visual"><div className="hero-blob"/><img className="hero-food" src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1100&q=90" alt="Fresh campus meal bowl"/><div className="floating-card pickup-card"><span className="float-icon">✓</span><div><b>Ready for pickup</b><small>Your meal is waiting</small></div></div><div className="floating-card time-card"><span className="clock-icon">◷</span><div><b>Less waiting</b><small>Order ahead, collect easy</small></div></div></div>
      </section>}

      {page === 'home' && <section className="benefits"><div><span className="benefit-icon">⌕</span><b>Choose your stall</b><small>Explore food around campus.</small></div><div><span className="benefit-icon">▤</span><b>Order ahead</b><small>Customise your meal your way.</small></div><div><span className="benefit-icon">↗</span><b>Easy pickup</b><small>Know when your food is ready.</small></div></section>}

      {page === 'how' && <section className="content-page"><button className="back-link" onClick={goHome}>← Back to home</button><div className="section-heading"><div className="eyebrow">SIMPLE AS 1, 2, 3</div><h2>How to order</h2><p>From choosing your meal to picking it up, we keep things simple.</p></div><div className="steps-grid"><Step n="01" icon="⌕" title="Choose a stall" text="Browse the campus stalls and find something you feel like eating."/><Step n="02" icon="＋" title="Build your order" text="Select your food, add extras, write a note and choose a pickup time."/><Step n="03" icon="✓" title="Pay & pick up" text="Choose the available payment method, track your order and collect when it is ready."/></div><button className="primary centered" onClick={() => setPage('stalls')}>Start ordering <span>↗</span></button></section>}

      {page === 'stalls' && <section className="content-page"><div className="section-heading left"><div className="eyebrow">YOUR CAMPUS FOOD SPOTS</div><h2>Find your favourite stall.</h2><p>Choose a stall to explore its menu.</p></div><div className="stall-grid">{stalls.map((stall) => <button className="stall-card" key={stall.id} onClick={() => openMenu(stall)}><img src={stall.image} alt={stall.name}/><div className="stall-info"><div className="stall-meta"><span>{stall.category}</span><span className="open-label"><i/> Open today*</span></div><h3>{stall.name}</h3><p>{stall.description}</p><div className="stall-bottom"><small>◷ {stall.time}</small><b>View menu <span>→</span></b></div></div></button>)}</div><p className="demo-note">*Sample stall information for prototype demonstration. Actual operating hours will be managed by each vendor.</p></section>}

      {page === 'menu' && <section className="content-page"><button className="back-link" onClick={() => setPage('stalls')}>← All stalls</button><div className="menu-banner"><img src={selectedStall.image} alt=""/><div><div className="eyebrow">CAMPUS STALL</div><h2>{selectedStall.name}</h2><p>{selectedStall.description}</p><small>◷ {selectedStall.time}</small></div></div><div className="menu-toolbar"><div><h2>Our menu</h2><p>Choose what you would like to have.</p></div><div className="category-tabs"><button className={activeCategory==='food'?'active':''} onClick={()=>setActiveCategory('food')}>Food</button><button className={activeCategory==='drinks'?'active':''} onClick={()=>setActiveCategory('drinks')}>Drinks</button></div></div><div className="food-grid">{(menus[selectedStall.id][activeCategory] || []).map((item)=><article className={`food-card ${!item.available?'unavailable':''}`} key={item.id}><img src={item.image} alt={item.name}/><div className="food-info"><div><h3>{item.name}</h3><b>{money(item.price)}</b></div>{item.available?<button className="add-button" onClick={()=>addToCart(item)}>+ Add</button>:<span className="unavailable-label">Tidak tersedia</span>}</div></article>)}</div><div className="sticky-cart"><span>{cartCount} item in cart <b>{money(subtotal)}</b></span><button className="primary" onClick={()=>setPage('cart')} disabled={!cartCount}>View cart →</button></div></section>}

      {page === 'cart' && <section className="content-page narrow-page"><button className="back-link" onClick={() => setPage('stalls')}>← Continue browsing</button><div className="section-heading left"><div className="eyebrow">YOUR ORDER</div><h2>Shopping cart</h2><p>Check your items before continuing.</p></div>{cart.length===0?<div className="empty-state"><span>🛍️</span><h3>Your cart is empty</h3><p>Choose a stall and add something delicious.</p><button className="primary" onClick={()=>setPage('stalls')}>Explore stalls</button></div>:<><div className="cart-list">{cart.map(item=><div className="cart-row" key={item.id}><div><b>{item.name}</b><small>{item.stallName} · {money(item.price)} each</small></div><div className="quantity"><button onClick={()=>updateQty(item.id,-1)}>−</button><b>{item.quantity}</b><button onClick={()=>updateQty(item.id,1)}>+</button></div><strong>{money(item.price*item.quantity)}</strong></div>)}</div><div className="cart-total"><span>Subtotal</span><b>{money(subtotal)}</b></div><div className="prototype-callout">Next step in the full system: food customisation, pickup slot selection and checkout.</div><button className="primary full" onClick={()=>setPage('checkout')}>Continue to checkout <span>→</span></button></>}</section>}

      {page === 'checkout' && <section className="content-page narrow-page"><button className="back-link" onClick={()=>setPage('cart')}>← Back to cart</button><div className="section-heading left"><div className="eyebrow">CHECKOUT PREVIEW</div><h2>Almost there.</h2><p>This is a design preview. Payment and order confirmation will be connected after backend setup.</p></div><div className="checkout-panel"><h3>Order summary</h3>{cart.map(item=><div className="summary-line" key={item.id}><span>{item.quantity} × {item.name}</span><b>{money(item.price*item.quantity)}</b></div>)}<div className="summary-line total"><span>Total</span><b>{money(subtotal)}</b></div><h3>Pickup preference</h3><label className="field-label">Preferred pickup time</label><input className="field" type="time" defaultValue="12:30"/><p className="field-hint">Available slots will follow each stall's operating hours and capacity.</p><h3>Payment method</h3><label className="payment-option"><input type="radio" name="payment" defaultChecked/> <span><b>QR payment</b><small>Scan the stall's payment QR. Vendor verifies the payment.</small></span></label><label className="payment-option"><input type="radio" name="payment"/> <span><b>Cash on pickup</b><small>Pay at the stall when collecting your order.</small></span></label><button className="primary full" onClick={()=>setNotice('Checkout is a prototype preview. Backend connection is required to place a real order.')}>Review order</button></div></section>}

      {page === 'auth' && <section className="content-page narrow-page"><button className="back-link" onClick={goHome}>← Back to home</button><div className="auth-card"><div className="brand-mark large">p</div><div className="eyebrow">PKS EATS COMMUNITY</div><h2>{authMode==='register'?'Create your student account':'Welcome back'}</h2><p>{authMode==='register'?'Register to start ordering from campus stalls.':'Log in to view your orders and continue.'}</p><form onSubmit={(e)=>{e.preventDefault();setNotice('Account registration and login will be activated after Supabase setup.')}}><label className="field-label">Full name</label>{authMode==='register'&&<input className="field" placeholder="Your full name" required/>}<label className="field-label">Student email</label><input className="field" type="email" placeholder="name@student.pks.edu.my" required/><label className="field-label">Password</label><input className="field" type="password" placeholder="At least 8 characters" minLength="8" required/><button className="primary full" type="submit">{authMode==='register'?'Create account':'Log in'}</button></form><p className="switch-auth">{authMode==='register'?'Already have an account?':'New to PKS Eats?'} <button onClick={()=>setAuthMode(authMode==='register'?'login':'register')}>{authMode==='register'?'Log in':'Register'}</button></p></div></section>}
    </main>

    <footer className="footer"><div className="footer-brand"><span className="brand-mark">p</span><div><b>pks<span className="brand-blue">eats</span></b><small>POLITEKNIK KUCHING SARAWAK</small></div></div><span>Campus food, made simple.</span><small>© 2026 PKS Eats · Student FYP prototype</small></footer>
    {notice && <div className="toast">✓ {notice}</div>}
  </div>;
}

function Step({n,icon,title,text}) { return <article className="step-card"><div className="step-top"><span>{n}</span><b>{icon}</b></div><h3>{title}</h3><p>{text}</p></article>; }

export default App;
