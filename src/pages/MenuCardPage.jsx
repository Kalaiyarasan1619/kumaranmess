import React, { useState } from 'react'

const FOODS = [
  {
    category: 'Biryani',
    name: 'Chicken Biryani',
    price: '₹170',
    desc: 'Aromatic basmati rice with tender chicken, served with thick brinjal raita',
    img: 'https://images.unsplash.com/photo-1563379091339-03246963d12f?w=600&q=85',
    badge: 'Best Seller',
  },
  {
    category: 'Biryani',
    name: 'Mutton Biryani',
    price: '₹200',
    desc: 'Slow-cooked mutton layered with fragrant spiced rice and signature raita',
    img: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&q=85',
    badge: 'Must Try',
  },
  {
    category: 'Starters',
    name: 'Chicken 65',
    price: '₹160',
    desc: 'Crispy deep-fried chicken tossed in fiery red spices and curry leaves',
    img: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=600&q=85',
    badge: 'Spicy 🌶',
  },
  {
    category: 'Starters',
    name: 'Chilli Chicken',
    price: '₹160',
    desc: 'Juicy chicken tossed in bold Indo-Chinese chilli sauce with peppers',
    img: 'https://images.unsplash.com/photo-1628294895950-9805252327bc?w=600&q=85',
    badge: 'Popular',
  },
  {
    category: 'Starters',
    name: 'Nethili Fish Fry',
    price: '₹150',
    desc: 'Fresh Nethili fish marinated in Chettinad masala, shallow fried to perfection',
    img: 'https://images.unsplash.com/photo-1627308595171-d1b5d67129c4?w=600&q=85',
    badge: 'Seafood',
  },
  {
    category: 'Meals',
    name: 'Veg Meals',
    price: '₹120',
    desc: 'Unlimited white rice, sambar, rasam, kootu, poriyal, buttermilk & sweet',
    img: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=85',
    badge: 'Unlimited',
  },
  {
    category: 'Meals',
    name: 'Non-Veg Meals',
    price: '₹170',
    desc: 'Rice with chicken, mutton & fish gravies plus full veg sides',
    img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&q=85',
    badge: 'Unlimited',
  },
  {
    category: 'Breads',
    name: 'Kothu Parotta',
    price: '₹90',
    desc: 'Shredded parotta stir-fried with eggs, spices and choice of meat',
    img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&q=85',
    badge: 'Hot Pick',
  },
]

const CATS = ['All', 'Biryani', 'Starters', 'Meals', 'Breads']

const REVIEWS = [
  { name: 'Priya S.', loc: 'Ramapuram', stars: 5, text: 'Chicken biryani with brinjal raita is absolutely divine! Best mess in Chennai without doubt.' },
  { name: 'Karthik R.', loc: 'K.K. Nagar', stars: 5, text: 'Unlimited non-veg meals for ₹170 — unbeatable value. Mutton chukka is outstanding!' },
  { name: 'Meena D.', loc: 'Cuddalore', stars: 4, text: 'Authentic Chettinad flavors that remind me of home. Fish curry is super tasty and fresh.' },
]

const LOCS = [
  { name: 'K.K. Nagar, Chennai', addr: 'Munusamy Road, K.K. Nagar', tag: 'Dine-in & Delivery', note: 'Crispy dosas, rich Chettinad curries & Biryani', img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700&q=85' },
  { name: 'Ramapuram, Chennai', addr: 'Near SRM, Ramapuram', tag: 'Best Biryani Spot', note: 'Famous for Chicken & Mutton Biryani with thick brinjal raita', img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=85' },
  { name: 'Allpetai, Cuddalore', addr: 'Manjakuppam, Cuddalore', tag: '15 Years Legacy', note: 'Best Fish Curry, Nethili Fry & fresh seafood varieties', img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=700&q=85' },
]

export default function MenuCardPage() {
  const [cat, setCat] = useState('All')
  const foods = cat === 'All' ? FOODS : FOODS.filter(f => f.category === cat)

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:wght@300;400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body { background: #fdf6ee; }

        .pf { font-family: 'Playfair Display', Georgia, serif; }
        .dm { font-family: 'DM Sans', system-ui, sans-serif; }

        /* ── animations ── */
        @keyframes fadeUp   { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeLeft { from{opacity:0;transform:translateX(40px)} to{opacity:1;transform:translateX(0)} }
        @keyframes floatY   { 0%,100%{transform:translateY(0)}   50%{transform:translateY(-16px)} }
        @keyframes floatY2  { 0%,100%{transform:translateY(0)}   50%{transform:translateY(-10px)} }
        @keyframes pulse    { 0%,100%{box-shadow:0 0 0 0 rgba(185,28,28,.4)} 50%{box-shadow:0 0 0 14px rgba(185,28,28,0)} }
        @keyframes spin     { to{transform:rotate(360deg)} }
        @keyframes blob     { 0%,100%{border-radius:60% 40% 55% 45%/50% 55% 45% 60%} 50%{border-radius:40% 60% 45% 55%/60% 45% 55% 40%} }
        @keyframes scaleIn  { from{opacity:0;transform:scale(.9)} to{opacity:1;transform:scale(1)} }

        .a-up   { animation: fadeUp   .7s ease both }
        .a-up2  { animation: fadeUp   .7s .15s ease both }
        .a-up3  { animation: fadeUp   .7s .30s ease both }
        .a-up4  { animation: fadeUp   .7s .45s ease both }
        .a-up5  { animation: fadeUp   .7s .60s ease both }
        .a-left { animation: fadeLeft .7s .2s  ease both }
        .a-sc   { animation: scaleIn  .6s ease both }

        .float1 { animation: floatY  4s ease-in-out infinite }
        .float2 { animation: floatY2 5.5s ease-in-out infinite }
        .blob   { animation: blob    9s ease-in-out infinite }
        .spin   { animation: spin    25s linear infinite }
        .pulse  { animation: pulse   2.5s ease-in-out infinite }

        /* ── glass ── */
        .glass {
          background: rgba(255,255,255,.55);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(255,255,255,.75);
        }

        /* ── card hover ── */
        .card { transition: transform .3s ease, box-shadow .3s ease; }
        .card:hover { transform: translateY(-8px); box-shadow: 0 24px 48px rgba(120,10,10,.14); }

        /* ── food image zoom ── */
        .img-wrap { overflow: hidden; }
        .img-wrap img { transition: transform .45s ease; }
        .card:hover .img-wrap img { transform: scale(1.08); }

        /* ── btn ── */
        .btn-red {
          background: linear-gradient(135deg,#b91c1c,#dc2626);
          color: #fff;
          border: none;
          cursor: pointer;
          transition: all .25s ease;
        }
        .btn-red:hover {
          background: linear-gradient(135deg,#991b1b,#b91c1c);
          box-shadow: 0 0 32px rgba(185,28,28,.55), 0 6px 20px rgba(185,28,28,.3);
          transform: translateY(-2px);
        }
        .btn-ghost {
          background: rgba(255,255,255,.65);
          border: 1.5px solid rgba(185,28,28,.25);
          color: #7f1d1d;
          cursor: pointer;
          transition: all .25s ease;
          backdrop-filter: blur(8px);
        }
        .btn-ghost:hover { background: rgba(255,255,255,.9); transform: translateY(-2px); }

        /* ── section divider ── */
        .wave-top::before {
          content: '';
          display: block;
          width: 100%;
          height: 60px;
          background: inherit;
          clip-path: ellipse(55% 100% at 50% 100%);
          margin-top: -60px;
        }

        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #fdf6ee; }
        ::-webkit-scrollbar-thumb { background: #b91c1c; border-radius: 3px; }
      `}</style>

      <div className="dm" style={{ background: '#fdf6ee', minHeight: '100vh' }}>

        {/* ══════════════════════════════════════════
            HERO
        ══════════════════════════════════════════ */}
        <section style={{ background: 'linear-gradient(140deg,#fff7ed 0%,#ffedd5 50%,#fecaca 100%)', minHeight: '100vh', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>

          {/* BG decorations */}
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            {/* large soft circle */}
            <div className="blob" style={{ position:'absolute', width:'600px', height:'500px', top:'5%', left:'32%', background:'rgba(255,255,255,.38)', filter:'blur(4px)' }} />
            <div className="blob" style={{ position:'absolute', width:'320px', height:'270px', top:'-60px', right:'40px', background:'rgba(255,255,255,.35)', animationDelay:'4s' }} />
            {/* spinning dashed ring */}
            <div className="spin" style={{ position:'absolute', width:'360px', height:'360px', top:'50%', right:'5%', marginTop:'-180px', border:'3px dashed rgba(185,28,28,.08)', borderRadius:'50%' }} />
            <div className="spin" style={{ position:'absolute', width:'220px', height:'220px', top:'10%', left:'10%', border:'2px dashed rgba(185,28,28,.07)', borderRadius:'50%', animationDuration:'18s', animationDirection:'reverse' }} />
            {/* tiny dots */}
            {[...Array(8)].map((_,i) => (
              <div key={i} style={{ position:'absolute', borderRadius:'50%', background:'rgba(185,28,28,.12)', width: i%2===0?'12px':'7px', height: i%2===0?'12px':'7px', top:`${10+i*10}%`, left:`${3+i*2.5}%` }} />
            ))}
            {/* leaf doodle */}
            <svg style={{ position:'absolute', top:'8%', left:'46%', opacity:.1, transform:'rotate(20deg)' }} width="60" height="60" viewBox="0 0 60 60" fill="none">
              <path d="M6 54C6 54 16 10 54 6C54 6 46 44 6 54Z" stroke="#7f1d1d" strokeWidth="3"/>
              <line x1="30" y1="30" x2="6" y2="54" stroke="#7f1d1d" strokeWidth="2"/>
            </svg>
            {/* spoon doodle */}
            <svg style={{ position:'absolute', bottom:'15%', left:'40%', opacity:.08 }} width="30" height="80" viewBox="0 0 30 80" fill="none">
              <ellipse cx="15" cy="10" rx="12" ry="10" stroke="#7f1d1d" strokeWidth="2.5"/>
              <line x1="15" y1="20" x2="15" y2="80" stroke="#7f1d1d" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          </div>

          {/* HERO CONTENT */}
          <div style={{ maxWidth:'1320px', margin:'0 auto', padding:'0 48px', width:'100%', display:'grid', gridTemplateColumns:'1fr 1fr 300px', alignItems:'center', gap:'40px' }}>

            {/* ── LEFT ── */}
            <div style={{ zIndex:2 }}>
              {/* Tag */}
              <div className="a-up" style={{ display:'inline-flex', alignItems:'center', gap:'8px', background:'rgba(185,28,28,.09)', border:'1px solid rgba(185,28,28,.22)', borderRadius:'999px', padding:'6px 18px', marginBottom:'24px' }}>
                <span style={{ width:'8px', height:'8px', borderRadius:'50%', background:'#b91c1c', display:'inline-block' }} className="pulse" />
                <span style={{ fontSize:'11px', fontWeight:600, letterSpacing:'2.5px', textTransform:'uppercase', color:'#b91c1c' }}>15 Years of Authentic Taste</span>
              </div>

              {/* Headline */}
              <h1 className="pf a-up2" style={{ fontSize:'clamp(3rem,4.5vw,5.5rem)', fontWeight:900, lineHeight:1.0, color:'#3b0a0a', marginBottom:'24px', letterSpacing:'-2px' }}>
                KUMARAN MESS<br />South Indian<br />
                <em style={{ color:'#b91c1c', fontStyle:'italic' }}>Flavours</em>
              </h1>

              {/* Location */}
              <p className="a-up3" style={{ display:'flex', alignItems:'center', gap:'6px', fontSize:'14px', fontWeight:500, color:'#78350f', marginBottom:'10px' }}>
                <svg width="14" height="14" fill="#b91c1c" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                Chennai · Cuddalore · Dharmapuri
              </p>
              <p className="a-up3" style={{ fontSize:'14px', color:'#92400e', fontWeight:300, lineHeight:1.7, marginBottom:'36px' }}>
                Chettinad recipes, generous portions &amp; budget-friendly prices.<br />Open every day 11:30 AM – 11:00 PM
              </p>

              {/* Buttons */}
              <div className="a-up4" style={{ display:'flex', gap:'16px', alignItems:'center', marginBottom:'40px' }}>
                <button className="btn-red" style={{ padding:'14px 36px', borderRadius:'999px', fontSize:'14px', fontWeight:600, display:'flex', alignItems:'center', gap:'8px' }}>
                  Order Now
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </button>
                <button className="btn-ghost" style={{ padding:'14px 28px', borderRadius:'999px', fontSize:'14px', fontWeight:500 }}>
                  View Menu
                </button>
              </div>

              {/* Stats */}
              <div className="a-up5" style={{ display:'flex', gap:'40px', paddingTop:'28px', borderTop:'1px solid rgba(185,28,28,.15)' }}>
                {[['₹120','Veg Meals from'],['4.9★','Customer Rating'],['15+','Years Legacy']].map(([v,l]) => (
                  <div key={l}>
                    <p className="pf" style={{ fontSize:'1.6rem', fontWeight:900, color:'#7f1d1d', lineHeight:1 }}>{v}</p>
                    <p style={{ fontSize:'12px', color:'#b45309', marginTop:'4px', fontWeight:300 }}>{l}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ── CENTER HERO IMAGE ── */}
            <div style={{ position:'relative', display:'flex', justifyContent:'center', alignItems:'center', zIndex:1 }}>
              {/* glow ring */}
              <div style={{ position:'absolute', width:'360px', height:'360px', borderRadius:'50%', background:'radial-gradient(circle,rgba(185,28,28,.18) 0%,transparent 70%)', filter:'blur(30px)' }} />

              {/* main card */}
              <div className="float1 glass" style={{ borderRadius:'28px', overflow:'hidden', width:'300px', height:'320px', boxShadow:'0 30px 70px rgba(120,10,10,.22)', transform:'rotate(3deg)', position:'relative' }}>
                <img
                  src="https://images.unsplash.com/photo-1563379091339-03246963d12f?w=700&q=90"
                  alt="Chicken Biryani"
                  style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}
                />
                <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top,rgba(0,0,0,.5) 0%,transparent 55%)' }} />
                <div style={{ position:'absolute', bottom:'20px', left:'20px' }}>
                  <span className="pf" style={{ color:'#fff', fontSize:'18px', fontWeight:700 }}>Chicken Biryani</span>
                  <br/>
                  <span style={{ color:'rgba(255,255,255,.75)', fontSize:'13px', fontWeight:300 }}>Chettinad Special</span>
                </div>
              </div>

              {/* meals badge */}
              <div className="pulse" style={{ position:'absolute', bottom:'-20px', left:'50%', transform:'translateX(-50%)', background:'linear-gradient(135deg,#b91c1c,#dc2626)', borderRadius:'20px', padding:'12px 22px', boxShadow:'0 10px 30px rgba(185,28,28,.45)', textAlign:'center', border:'2.5px solid rgba(255,255,255,.5)', minWidth:'110px', zIndex:5 }}>
                <p style={{ color:'rgba(255,255,255,.85)', fontSize:'10px', fontWeight:600, letterSpacing:'2px', textTransform:'uppercase' }}>Meals From</p>
                <p className="pf" style={{ color:'#fff', fontSize:'28px', fontWeight:900, lineHeight:1 }}>₹120</p>
              </div>
            </div>

            {/* ── RIGHT STACK ── */}
            <div className="a-left" style={{ display:'flex', flexDirection:'column', gap:'16px', zIndex:2 }}>
              {/* Mutton Biryani card */}
              <div className="float1 glass card" style={{ borderRadius:'20px', overflow:'hidden', boxShadow:'0 12px 32px rgba(120,10,10,.12)', cursor:'pointer' }}>
                <div className="img-wrap" style={{ height:'120px' }}>
                  <img src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&q=80" alt="Mutton Biryani" style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}/>
                </div>
                <div style={{ padding:'10px 14px' }}>
                  <p className="pf" style={{ fontSize:'14px', fontWeight:700, color:'#3b0a0a' }}>Mutton Biryani</p>
                  <p style={{ fontSize:'12px', color:'#92400e', fontWeight:300 }}>₹200 · Must Try</p>
                </div>
              </div>

              {/* Chicken 65 card */}
              <div className="float2 glass card" style={{ borderRadius:'20px', overflow:'hidden', boxShadow:'0 12px 32px rgba(120,10,10,.12)', cursor:'pointer' }}>
                <div className="img-wrap" style={{ height:'120px' }}>
                  <img src="https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=400&q=80" alt="Chicken 65" style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}/>
                </div>
                <div style={{ padding:'10px 14px' }}>
                  <p className="pf" style={{ fontSize:'14px', fontWeight:700, color:'#3b0a0a' }}>Chicken 65</p>
                  <p style={{ fontSize:'12px', color:'#92400e', fontWeight:300 }}>₹160 · Spicy 🌶</p>
                </div>
              </div>

              {/* Rating chip */}
              <div className="glass" style={{ borderRadius:'16px', padding:'12px 16px', display:'flex', alignItems:'center', gap:'10px', boxShadow:'0 6px 20px rgba(120,10,10,.08)' }}>
                <span style={{ fontSize:'24px' }}>⭐</span>
                <div>
                  <p style={{ fontSize:'13px', fontWeight:600, color:'#3b0a0a', lineHeight:1 }}>Top Rated</p>
                  <p style={{ fontSize:'11px', color:'#b45309', fontWeight:300 }}>Chennai 2025</p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ══════════════════════════════════════════
            INFO BAR
        ══════════════════════════════════════════ */}
        <div style={{ background:'linear-gradient(135deg,#991b1b,#b91c1c,#dc2626)', padding:'18px 0' }}>
          <div style={{ maxWidth:'1320px', margin:'0 auto', padding:'0 48px', display:'flex', flexWrap:'wrap', justifyContent:'space-between', alignItems:'center', gap:'20px' }}>
            {[
              ['🕐','Open Daily','11:30 AM – 11:00 PM'],
              ['📍','Locations','Chennai · Cuddalore · Dharmapuri'],
              ['💰','Price for Two','₹500 – ₹550'],
              ['🛵','Order Online','Zomato & Swiggy'],
            ].map(([icon, label, val]) => (
              <div key={label} style={{ display:'flex', alignItems:'center', gap:'12px' }}>
                <span style={{ fontSize:'22px' }}>{icon}</span>
                <div>
                  <p style={{ color:'rgba(255,255,255,.65)', fontSize:'11px', fontWeight:400 }}>{label}</p>
                  <p style={{ color:'#fff', fontSize:'14px', fontWeight:600 }}>{val}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════════
            MENU SECTION
        ══════════════════════════════════════════ */}
        <section style={{ padding:'80px 0', background:'#fdf6ee' }}>
          <div style={{ maxWidth:'1320px', margin:'0 auto', padding:'0 48px' }}>

            {/* heading */}
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:'48px', flexWrap:'wrap', gap:'20px' }}>
              <div>
                <p style={{ fontSize:'11px', fontWeight:600, letterSpacing:'3px', textTransform:'uppercase', color:'#b91c1c', marginBottom:'8px' }}>What We Serve</p>
                <h2 className="pf" style={{ fontSize:'clamp(2.2rem,4vw,3.5rem)', fontWeight:900, color:'#3b0a0a', lineHeight:1.1 }}>
                  Our Signature <span style={{ color:'#b91c1c' }}>Menu</span>
                </h2>
                <p style={{ fontSize:'14px', color:'#92400e', fontWeight:300, marginTop:'8px' }}>Authentic Chettinad flavours, crafted with family recipes</p>
              </div>

              {/* tabs */}
              <div style={{ display:'flex', gap:'10px', flexWrap:'wrap' }}>
                {CATS.map(c => (
                  <button
                    key={c}
                    onClick={() => setCat(c)}
                    style={{
                      padding:'10px 22px',
                      borderRadius:'999px',
                      fontSize:'13px',
                      fontWeight:500,
                      cursor:'pointer',
                      border:'none',
                      transition:'all .25s ease',
                      ...(cat === c
                        ? { background:'linear-gradient(135deg,#b91c1c,#dc2626)', color:'#fff', boxShadow:'0 6px 20px rgba(185,28,28,.35)' }
                        : { background:'rgba(255,255,255,.8)', color:'#78350f', border:'1.5px solid rgba(185,28,28,.2)' })
                    }}
                  >{c}</button>
                ))}
              </div>
            </div>

            {/* grid */}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:'24px' }}>
              {foods.map((item, i) => (
                <div key={i} className="card glass" style={{ borderRadius:'24px', overflow:'hidden', boxShadow:'0 8px 32px rgba(120,10,10,.08)' }}>
                  <div className="img-wrap" style={{ height:'200px', position:'relative' }}>
                    <img src={item.img} alt={item.name} style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}/>
                    {item.badge && (
                      <span style={{ position:'absolute', top:'14px', left:'14px', background:'linear-gradient(135deg,#b91c1c,#dc2626)', color:'#fff', fontSize:'11px', fontWeight:600, padding:'5px 12px', borderRadius:'999px', boxShadow:'0 4px 12px rgba(185,28,28,.4)' }}>
                        {item.badge}
                      </span>
                    )}
                    <span style={{ position:'absolute', top:'14px', right:'14px', background:'rgba(255,255,255,.9)', color:'#b91c1c', fontSize:'12px', fontWeight:700, padding:'5px 12px', borderRadius:'999px', backdropFilter:'blur(8px)' }}>
                      {item.category}
                    </span>
                  </div>
                  <div style={{ padding:'20px' }}>
                    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'8px', gap:'8px' }}>
                      <h3 className="pf" style={{ fontSize:'17px', fontWeight:700, color:'#3b0a0a', lineHeight:1.2 }}>{item.name}</h3>
                      <span className="pf" style={{ fontSize:'19px', fontWeight:900, color:'#b91c1c', flexShrink:0 }}>{item.price}</span>
                    </div>
                    <p style={{ fontSize:'13px', color:'#92400e', fontWeight:300, lineHeight:1.65, marginBottom:'16px' }}>{item.desc}</p>
                    <button className="btn-red" style={{ width:'100%', padding:'11px 0', borderRadius:'14px', fontSize:'13px', fontWeight:600 }}>
                      Add to Order
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            FEATURE BANNER
        ══════════════════════════════════════════ */}
        <section style={{ background:'linear-gradient(135deg,#3b0a0a 0%,#7f1d1d 50%,#991b1b 100%)', padding:'72px 0', position:'relative', overflow:'hidden' }}>
          <div style={{ position:'absolute', inset:0, pointerEvents:'none' }}>
            <div className="blob" style={{ position:'absolute', width:'500px', height:'400px', top:'0', left:'-100px', background:'rgba(255,255,255,.04)' }}/>
            <div className="spin" style={{ position:'absolute', width:'300px', height:'300px', right:'-50px', top:'50%', marginTop:'-150px', border:'2px dashed rgba(255,255,255,.08)', borderRadius:'50%' }}/>
          </div>
          <div style={{ maxWidth:'1320px', margin:'0 auto', padding:'0 48px', display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'40px', textAlign:'center' }}>
            {[
              ['🍛','Chettinad Recipes','Traditional family recipes passed down for generations'],
              ['💸','Budget Friendly','Full meals starting from just ₹120'],
              ['⏰','Open Daily','Serving from 11:30 AM to 11:00 PM every day'],
              ['🚀','Fast Delivery','Order via Zomato & Swiggy for quick delivery'],
            ].map(([icon, title, desc]) => (
              <div key={title}>
                <div style={{ width:'64px', height:'64px', background:'rgba(255,255,255,.1)', borderRadius:'20px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'28px', margin:'0 auto 16px', border:'1px solid rgba(255,255,255,.15)' }}>
                  {icon}
                </div>
                <h3 className="pf" style={{ color:'#fff', fontSize:'18px', fontWeight:700, marginBottom:'8px' }}>{title}</h3>
                <p style={{ color:'rgba(255,255,255,.55)', fontSize:'13px', fontWeight:300, lineHeight:1.65 }}>{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════
            LOCATIONS
        ══════════════════════════════════════════ */}
        <section style={{ padding:'80px 0', background:'#fdf6ee' }}>
          <div style={{ maxWidth:'1320px', margin:'0 auto', padding:'0 48px' }}>
            <div style={{ textAlign:'center', marginBottom:'52px' }}>
              <p style={{ fontSize:'11px', fontWeight:600, letterSpacing:'3px', textTransform:'uppercase', color:'#b91c1c', marginBottom:'8px' }}>Find Us</p>
              <h2 className="pf" style={{ fontSize:'clamp(2.2rem,4vw,3.5rem)', fontWeight:900, color:'#3b0a0a' }}>
                Our <span style={{ color:'#b91c1c' }}>Locations</span>
              </h2>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'28px' }}>
              {LOCS.map((loc, i) => (
                <div key={i} className="card" style={{ borderRadius:'24px', overflow:'hidden', boxShadow:'0 10px 40px rgba(120,10,10,.1)', background:'#fff' }}>
                  <div className="img-wrap" style={{ height:'200px' }}>
                    <img src={loc.img} alt={loc.name} style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}/>
                  </div>
                  <div style={{ padding:'24px' }}>
                    <span style={{ background:'rgba(185,28,28,.09)', color:'#b91c1c', fontSize:'11px', fontWeight:600, padding:'5px 14px', borderRadius:'999px', display:'inline-block', marginBottom:'14px', letterSpacing:'1px' }}>
                      {loc.tag}
                    </span>
                    <h3 className="pf" style={{ fontSize:'20px', fontWeight:700, color:'#3b0a0a', marginBottom:'6px' }}>{loc.name}</h3>
                    <p style={{ fontSize:'13px', color:'#b91c1c', fontWeight:400, marginBottom:'10px', display:'flex', alignItems:'center', gap:'5px' }}>
                      <svg width="13" height="13" fill="#b91c1c" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/></svg>
                      {loc.addr}
                    </p>
                    <p style={{ fontSize:'13px', color:'#78350f', fontWeight:300, lineHeight:1.65 }}>{loc.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            REVIEWS
        ══════════════════════════════════════════ */}
        <section style={{ padding:'80px 0', background:'linear-gradient(180deg,#fff7ed 0%,#fdf6ee 100%)' }}>
          <div style={{ maxWidth:'1320px', margin:'0 auto', padding:'0 48px' }}>
            <div style={{ textAlign:'center', marginBottom:'52px' }}>
              <p style={{ fontSize:'11px', fontWeight:600, letterSpacing:'3px', textTransform:'uppercase', color:'#b91c1c', marginBottom:'8px' }}>Happy Customers</p>
              <h2 className="pf" style={{ fontSize:'clamp(2.2rem,4vw,3.5rem)', fontWeight:900, color:'#3b0a0a' }}>
                What They <span style={{ color:'#b91c1c' }}>Say</span>
              </h2>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'24px' }}>
              {REVIEWS.map((r, i) => (
                <div key={i} className="card glass" style={{ borderRadius:'24px', padding:'32px', boxShadow:'0 8px 32px rgba(120,10,10,.08)' }}>
                  {/* quote icon */}
                  <div style={{ fontSize:'48px', color:'rgba(185,28,28,.12)', lineHeight:1, marginBottom:'12px', fontFamily:'Georgia,serif' }}>"</div>
                  <p style={{ fontSize:'14px', color:'#451a03', fontWeight:300, lineHeight:1.8, marginBottom:'24px' }}>{r.text}</p>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:'12px' }}>
                      <div style={{ width:'44px', height:'44px', borderRadius:'50%', background:'linear-gradient(135deg,#b91c1c,#dc2626)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:700, fontSize:'16px' }}>
                        {r.name[0]}
                      </div>
                      <div>
                        <p style={{ fontWeight:600, fontSize:'14px', color:'#3b0a0a', lineHeight:1 }}>{r.name}</p>
                        <p style={{ fontSize:'12px', color:'#b45309', fontWeight:300, marginTop:'3px' }}>{r.loc}</p>
                      </div>
                    </div>
                    <span style={{ color:'#f59e0b', fontSize:'15px', letterSpacing:'2px' }}>{'★'.repeat(r.stars)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            CTA BANNER
        ══════════════════════════════════════════ */}
        <section style={{ padding:'72px 0', background:'linear-gradient(135deg,#b91c1c,#dc2626)' }}>
          <div style={{ maxWidth:'900px', margin:'0 auto', padding:'0 48px', textAlign:'center' }}>
            <h2 className="pf" style={{ fontSize:'clamp(2rem,4vw,3.2rem)', fontWeight:900, color:'#fff', marginBottom:'16px' }}>
              Ready to taste authentic<br />Chettinad flavours?
            </h2>
            <p style={{ color:'rgba(255,255,255,.75)', fontSize:'15px', fontWeight:300, marginBottom:'36px' }}>Order now on Zomato & Swiggy or visit us at any of our locations</p>
            <div style={{ display:'flex', gap:'16px', justifyContent:'center', flexWrap:'wrap' }}>
              <button style={{ background:'#fff', color:'#b91c1c', border:'none', padding:'15px 40px', borderRadius:'999px', fontSize:'14px', fontWeight:700, cursor:'pointer', boxShadow:'0 8px 24px rgba(0,0,0,.15)', transition:'transform .25s ease' }}
                onMouseOver={e=>e.currentTarget.style.transform='translateY(-3px)'}
                onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
                Order on Zomato
              </button>
              <button style={{ background:'transparent', color:'#fff', border:'2px solid rgba(255,255,255,.5)', padding:'15px 40px', borderRadius:'999px', fontSize:'14px', fontWeight:600, cursor:'pointer', transition:'all .25s ease' }}
                onMouseOver={e=>{e.currentTarget.style.background='rgba(255,255,255,.15)'; e.currentTarget.style.transform='translateY(-3px)'}}
                onMouseOut={e=>{e.currentTarget.style.background='transparent'; e.currentTarget.style.transform='translateY(0)'}}>
                Order on Swiggy
              </button>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            FOOTER
        ══════════════════════════════════════════ */}
        <footer style={{ background:'#1c0a0a', padding:'36px 0' }}>
          <div style={{ maxWidth:'1320px', margin:'0 auto', padding:'0 48px', display:'flex', flexWrap:'wrap', justifyContent:'space-between', alignItems:'center', gap:'20px' }}>
            <div style={{ display:'flex', alignItems:'center', gap:'12px' }}>
              <div style={{ width:'42px', height:'42px', borderRadius:'14px', background:'linear-gradient(135deg,#b91c1c,#dc2626)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'20px' }}>🍛</div>
              <div>
                <p className="pf" style={{ color:'#fff', fontSize:'18px', fontWeight:700, lineHeight:1 }}>Kumaran Mess</p>
                <p style={{ color:'rgba(255,255,255,.4)', fontSize:'12px', fontWeight:300 }}>Authentic Chettinad Cuisine</p>
              </div>
            </div>
            <p style={{ color:'rgba(255,255,255,.35)', fontSize:'13px', fontWeight:300 }}>© 2025 Kumaran Mess · All rights reserved</p>
            <div style={{ display:'flex', gap:'10px' }}>
              {['Zomato','Swiggy','Google'].map(p => (
                <span key={p} style={{ background:'rgba(255,255,255,.08)', color:'rgba(255,255,255,.6)', fontSize:'12px', fontWeight:500, padding:'7px 16px', borderRadius:'999px', border:'1px solid rgba(255,255,255,.1)' }}>{p}</span>
              ))}
            </div>
          </div>
        </footer>

      </div>
    </>
  )
}