import { useEffect, useMemo, useState } from 'react'
import { asset } from './assets'

const COLOURS = [
  { name: 'Midnight Blue', hex: '#16233A' },
  { name: 'Cognac', hex: '#8A4B24' },
  { name: 'Sand Beige', hex: '#CBB59A' },
]
const PRODUCTS = [
  { id:1, sku:'RM-TOT-001', name:'Atelier Laptop Tote', category:'Laptop Totes', gender:'women', price:18500, badge:'FLAGSHIP', img:asset('images/products/prod-tote.jpg'), desc:'A structured carry for the working day, cut from full-grain leather and finished by hand.', details:'Padded 15-inch laptop sleeve, interior zip pocket, magnetic closure and detachable shoulder strap.' },
  { id:2, sku:'RM-CRO-002', name:'Meridian Crossbody', category:'Crossbody & Slings', gender:'women', price:9800, badge:'BEST SELLER', img:asset('images/products/prod-crossbody.jpg'), desc:'Compact, considered, and made to move with you from morning to evening.', details:'Adjustable strap, two compartments, solid brass hardware and a suede-lined interior.' },
  { id:3, sku:'RM-BPK-003', name:'Sovereign Executive Backpack', category:'Executive Backpacks', gender:'men', price:21900, badge:'NEW', img:asset('images/products/prod-backpack.jpg'), desc:'Boardroom structure with the ease of a backpack, in enduring full-grain leather.', details:'Padded 16-inch laptop compartment, organiser panel, trolley sleeve and reinforced base.' },
  { id:4, sku:'RM-CLU-004', name:'Nocturne Evening Clutch', category:'Evening Clutches', gender:'women', price:7400, badge:'', img:asset('images/categories/cat-clutch.jpg'), desc:'An evening essential with a sculpted silhouette and a quiet gleam of brass.', details:'Detachable chain strap, card slots inside and a soft microfibre lining.' },
  { id:5, sku:'RM-WAL-005', name:'Heritage Bifold Wallet', category:'Wallets', gender:'men', price:4500, badge:'BEST SELLER', img:asset('images/products/prod-wallet.jpg'), desc:'Eight cards, folded notes, nothing more. A wallet reduced to its essentials.', details:'Eight card slots, two note sleeves and RFID-shielding lining.' },
  { id:6, sku:'RM-CRD-006', name:'Slim Card Holder', category:'Accessories', gender:'unisex', price:2900, badge:'', img:asset('images/products/prod-cardholder.jpg'), desc:'Six cards in a silhouette that disappears into a jacket pocket.', details:'Six card slots with a centre slip pocket, edge-painted by hand.' },
  { id:7, sku:'RM-BLT-007', name:'Classic Leather Belt', category:'Accessories', gender:'men', price:3800, badge:'', img:asset('images/products/prod-belt.jpg'), desc:'A single strap of full-grain leather with a solid brass buckle.', details:'35mm strap, five adjustment holes and a brushed brass buckle.' },
  { id:8, sku:'RM-DUF-008', name:'Voyager Duffel', category:'Executive Backpacks', gender:'men', price:24500, badge:'FLAGSHIP', img:asset('images/products/prod-duffel.jpg'), desc:'A weekend bag built for decades of departures, in rich cognac leather.', details:'45-litre capacity, shoe compartment, detachable shoulder strap and brass feet.' },
]
const CATEGORIES = [
  { name:'Laptop Totes', img:asset('images/categories/cat-tote.jpg') },
  { name:'Executive Backpacks', img:asset('images/categories/cat-backpack.jpg') },
  { name:'Crossbody & Slings', img:asset('images/categories/cat-crossbody.jpg') },
  { name:'Evening Clutches', img:asset('images/categories/cat-clutch.jpg') },
]
const fmt = n => '৳ ' + n.toLocaleString('en-IN')

const I = {
  search: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>,
  heart: f => <svg viewBox="0 0 24 24" fill={f?'currentColor':'none'} stroke="currentColor" strokeWidth="1.4"><path d="M12 20.5C7 16.5 3.5 13.2 3.5 9.3 3.5 6.4 5.7 4.5 8.2 4.5c1.6 0 3 .8 3.8 2 .8-1.2 2.2-2 3.8-2 2.5 0 4.7 1.9 4.7 4.8 0 3.9-3.5 7.2-8.5 11.2z"/></svg>,
  bag: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M5 8h14l-1.2 12H6.2L5 8z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/></svg>,
  eye: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg>,
  menu: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M3 7h18M3 12h18M3 17h18"/></svg>,
  x: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M5 5l14 14M19 5L5 19"/></svg>,
  cash: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><rect x="2.5" y="6" width="19" height="12"/><circle cx="12" cy="12" r="2.8"/></svg>,
  truck: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M2.5 6h12v10h-12zM14.5 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/></svg>,
  shield: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M12 3l7 2.5V11c0 5-3 8.5-7 10-4-1.5-7-5-7-10V5.5L12 3z"/><path d="m9 11.5 2 2 4-4"/></svg>,
  gem: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M7 4h10l3 5-8 11L4 9l3-5z"/><path d="M4 9h16M12 20L8.5 9 12 4l3.5 5L12 20"/></svg>,
  ig: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="3.5" y="3.5" width="17" height="17"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8" fill="currentColor"/></svg>,
  fb: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M15 4h-2.5A3.5 3.5 0 0 0 9 7.5V10H6.5v3.5H9V21h3.8v-7.5h2.7l.5-3.5h-3.2V7.8c0-.5.4-.8.9-.8H15V4z"/></svg>,
  wa: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.1z"/></svg>,
}

export default function App(){
  const [route,setRoute]=useState({page:'home'})
  const [cart,setCart]=useState([])
  const [wish,setWish]=useState([])
  const [cartOpen,setCartOpen]=useState(false)
  const [menuOpen,setMenuOpen]=useState(false)
  const [searchOpen,setSearchOpen]=useState(false)
  const [toast,setToast]=useState('')
  const [quick,setQuick]=useState(null)
  const go=(page,extra={})=>{setRoute({page,...extra});setMenuOpen(false);window.scrollTo({top:0})}
  const addToBag=(p,colour=COLOURS[1].name,open=true)=>{
    setCart(c=>{const k=p.id+colour;const ex=c.find(i=>i.key===k);return ex?c.map(i=>i.key===k?{...i,qty:i.qty+1}:i):[...c,{key:k,id:p.id,name:p.name,price:p.price,img:p.img,colour,qty:1}]})
    if(open)setCartOpen(true); setToast(p.name+' added to your bag'); setTimeout(()=>setToast(''),2600)
  }
  const toggleWish=id=>setWish(w=>w.includes(id)?w.filter(x=>x!==id):[...w,id])
  const count=cart.reduce((s,i)=>s+i.qty,0)
  const ctx={go,addToBag,wish,toggleWish,quickView:setQuick}
  return <div>
    <Header go={go} count={count} wishCount={wish.length} setCartOpen={setCartOpen} menuOpen={menuOpen} setMenuOpen={setMenuOpen} searchOpen={searchOpen} setSearchOpen={setSearchOpen}/>
    {route.page==='home'&&<Home {...ctx}/>}
    {route.page==='shop'&&<Shop key={JSON.stringify(route)} {...ctx} init={route}/>}
    {route.page==='product'&&<Product key={route.id} {...ctx} id={route.id}/>}
    {route.page==='story'&&<Story go={go}/>}
    {route.page==='contact'&&<Contact/>}
    {route.page==='cart'&&<CartPage cart={cart} setCart={setCart} go={go}/>}
    {route.page==='checkout'&&<CheckoutPage cart={cart} setCart={setCart} go={go}/>}
    <Footer go={go}/>
    <a className="wa-float" href="https://wa.me/8801711461528" target="_blank" rel="noreferrer" aria-label="WhatsApp">{I.wa}</a>
    {cartOpen&&<CartDrawer cart={cart} setCart={setCart} close={()=>setCartOpen(false)} go={go}/>}
    {quick&&<QuickView p={quick} close={()=>setQuick(null)} go={go} addToBag={addToBag}/>}
    {toast&&<div className="toast">{toast}</div>}
  </div>
}

function Header({go,count,wishCount,setCartOpen,menuOpen,setMenuOpen,searchOpen,setSearchOpen}){
  const [q,setQ]=useState('')
  const links=[['HOME','home'],['SHOP','shop'],['MEN','shop',{gender:'men'}],['WOMEN','shop',{gender:'women'}],['COLLECTIONS','shop'],['OUR STORY','story'],['CONTACT','contact']]
  useEffect(()=>{
    if(!menuOpen)return
    const prev=document.body.style.overflow
    document.body.style.overflow='hidden'
    const onKey=e=>{if(e.key==='Escape')setMenuOpen(false)}
    document.addEventListener('keydown',onKey)
    return ()=>{document.body.style.overflow=prev;document.removeEventListener('keydown',onKey)}
  },[menuOpen,setMenuOpen])
  return <header className="header">
    <div className="header-inner">
      <button className="icon-btn burger" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Menu" aria-expanded={menuOpen} aria-controls="mobile-menu">{I.menu}</button>
      <button className="logo" onClick={()=>go('home')}><img src={asset('images/brand/romans_logo_1.png')} alt="ROMANS"/></button>
      <nav className="nav">{links.map(([l,p,e])=><button key={l} onClick={()=>go(p,e||{})}>{l}</button>)}</nav>
      <div className="header-icons">
        <button className="icon-btn" onClick={()=>setSearchOpen(!searchOpen)} aria-label="Search">{I.search}</button>
        <button className="icon-btn hide-sm" onClick={()=>go('shop')} aria-label="Wishlist">{I.heart(wishCount>0)}{wishCount>0&&<span className="badge">{wishCount}</span>}</button>
        <button className="icon-btn" onClick={()=>setCartOpen(true)} aria-label="Bag">{I.bag}{count>0&&<span className="badge">{count}</span>}</button>
      </div>
    </div>
    {searchOpen&&<form className="search-strip" onSubmit={e=>{e.preventDefault();setSearchOpen(false);go('shop',{query:q})}}>
      <input autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder="Search totes, clutches, backpacks…"/>
      <button type="submit">SEARCH</button>
    </form>}
    <div className={'menu-wrap'+(menuOpen?' open':'')} aria-hidden={!menuOpen}>
      <div className="menu-scrim" onClick={()=>setMenuOpen(false)}/>
      <aside className="mobile-menu" id="mobile-menu" aria-label="Mobile navigation">
        <div className="menu-head">
          <img className="menu-logo" src={asset('images/brand/romans_logo_1.png')} alt="ROMANS"/>
          <button className="icon-btn menu-close" onClick={()=>setMenuOpen(false)} aria-label="Close menu">{I.x}</button>
        </div>
        <nav className="menu-nav">
          {links.map(([l,p,e])=><button key={l} onClick={()=>go(p,e||{})}>{l}</button>)}
          <button className="menu-extra" onClick={()=>{setMenuOpen(false);setSearchOpen(true)}}>{I.search}<span>SEARCH</span></button>
          <button className="menu-extra" onClick={()=>go('shop')}>{I.heart(wishCount>0)}<span>WISHLIST{wishCount>0?' ('+wishCount+')':''}</span></button>
          <a className="menu-phone" href="tel:+8801711461528">+880 1711-461528</a>
        </nav>
        <div className="menu-foot">
          <p>Premium full-grain leather goods, handcrafted in Dhaka.</p>
          <span>© 2026 ROMANS</span>
        </div>
      </aside>
    </div>
  </header>
}

function ProductCard({p,go,addToBag,wish,toggleWish,quickView}){
  const [colour,setColour]=useState(1)
  return <article className="card">
    <div className="card-img" onClick={()=>go('product',{id:p.id})}>
      <img src={p.img} alt={p.name}/>
      {p.badge&&<span className="card-badge">{p.badge}</span>}
      <button className="wish-btn" onClick={e=>{e.stopPropagation();toggleWish(p.id)}} aria-label="Wishlist">{I.heart(wish.includes(p.id))}</button>
      <div className="quick-view" onClick={e=>{e.stopPropagation();quickView(p)}}>{I.eye}<span>QUICK VIEW</span></div>
    </div>
    <h3 onClick={()=>go('product',{id:p.id})}>{p.name}</h3>
    <p className="card-cat">{p.category}</p>
    <p className="card-price">{fmt(p.price)}</p>
    <div className="swatches">{COLOURS.map((c,i)=><button key={c.name} title={c.name} className={'swatch'+(colour===i?' sel':'')} style={{background:c.hex}} onClick={()=>setColour(i)}/>)}<span>3 colours</span></div>
    <button className="btn-outline full" onClick={()=>addToBag(p,COLOURS[colour].name)}>ADD TO BAG</button>
  </article>
}

function QuickView({p,close,go,addToBag}){
  const [colour,setColour]=useState(1)
  useEffect(()=>{
    const onKey=e=>{if(e.key==='Escape')close()}
    document.addEventListener('keydown',onKey)
    document.body.style.overflow='hidden'
    return ()=>{document.removeEventListener('keydown',onKey);document.body.style.overflow=''}
  },[close])
  return <div className="qv-backdrop" onClick={close}>
    <div className="qv-modal" role="dialog" aria-label={p.name} onClick={e=>e.stopPropagation()}>
      <div className="qv-img"><img src={p.img} alt={p.name}/></div>
      <div className="qv-body">
        <button className="qv-close" onClick={close} aria-label="Close">{I.x}</button>
        <p className="qv-cat">{p.category}</p>
        <h3 className="qv-title">{p.name}</h3>
        <p className="qv-desc">{p.desc} {p.details}</p>
        <div className="qv-swatches">{COLOURS.map((c,i)=><button key={c.name} title={c.name} aria-label={c.name} className={'qv-swatch'+(colour===i?' sel':'')} style={{background:c.hex}} onClick={()=>setColour(i)}/>)}</div>
        <button className="qv-add" onClick={()=>{close();addToBag(p,COLOURS[colour].name)}}>ADD TO BAG</button>
        <button className="qv-details" onClick={()=>{close();go('product',{id:p.id})}}>View full details</button>
      </div>
    </div>
  </div>
}

function SectionHead({eyebrow,title,link,onLink,light}){
  return <div className="section-head">
    <div><p className={'eyebrow'+(light?' gold':'')}>{eyebrow}</p><h2>{title}</h2></div>
    {link&&<button className="text-link" onClick={onLink}>{link} →</button>}
  </div>
}

function Home(ctx){
  const {go}=ctx
  const featured=PRODUCTS.filter(p=>[1,2,3].includes(p.id))
  const services=[
    [I.cash,'CASH ON DELIVERY','Pay at your door, anywhere in Bangladesh'],
    [I.truck,'NATIONWIDE DELIVERY','Dhaka in 24h · 64 districts in 2–3 days'],
    [I.shield,'1-YEAR WARRANTY','Craftsmanship guaranteed'],
    [I.gem,'AUTHENTIC FULL-GRAIN','Sourced from the finest tanneries'],
  ]
  return <main>
    <section className="hero">
      <img src={asset('images/hero/hero.jpg')} alt="ROMANS premium leather tote"/>
      <div className="hero-lockup"><h1>ROMANS</h1><p>DEFINING ELEGANCE</p></div>
      <button className="btn-outline hero-cta" onClick={()=>go('shop')}>EXPLORE COLLECTION</button>
    </section>
    <section className="services">{services.map(([icon,t,s])=><div key={t} className="service"><span className="service-icon">{icon}</span><h4>{t}</h4><p>{s}</p></div>)}</section>
    <section className="section">
      <SectionHead eyebrow="THE COLLECTIONS" title="Considered forms, enduring materials." link="VIEW ALL COLLECTIONS" onLink={()=>go('shop')}/>
      <div className="cat-grid">{CATEGORIES.map(c=><article key={c.name} className="cat-card" onClick={()=>go('shop',{category:c.name})}>
        <div className="cat-img"><img src={c.img} alt={c.name}/></div><h3>{c.name}</h3><span className="text-link">VIEW COLLECTION</span>
      </article>)}</div>
    </section>
    <section className="section beige">
      <SectionHead eyebrow="FLAGSHIP PIECES" title="Featured Pieces" link="VIEW ALL" onLink={()=>go('shop')}/>
      <div className="prod-grid three">{featured.map(p=><ProductCard key={p.id} p={p} {...ctx}/>)}</div>
    </section>
    <section className="split">
      <div className="split-img"><img src={asset('images/hero/for-him.jpg')} alt="ROMANS for him"/></div>
      <div className="split-text"><p className="eyebrow">FOR HIM</p><h2>Built for the boardroom.</h2>
        <p>Structured silhouettes in full-grain leather, made for the working week and everything after it. Laptop-ready interiors, solid brass hardware, and a finish that deepens with every year of use.</p>
        <button className="btn-outline" onClick={()=>go('shop',{gender:'men'})}>EXPLORE MEN'S</button></div>
    </section>
    <section className="split reverse">
      <div className="split-text"><p className="eyebrow">FOR HER</p><h2>Grace, carried daily.</h2>
        <p>Totes, crossbodies and clutches that move effortlessly from desk to dinner. Each piece is cut, stitched and edge-finished by hand in our Dhaka atelier.</p>
        <button className="btn-outline" onClick={()=>go('shop',{gender:'women'})}>EXPLORE WOMEN'S</button></div>
      <div className="split-img"><img src={asset('images/hero/for-her.jpg')} alt="ROMANS for her"/></div>
    </section>
    <section className="atelier">
      <div className="atelier-text"><p className="eyebrow gold">THE ATELIER</p>
        <h2>Handcrafted in Dhaka, made to be inherited.</h2>
        <p>Every ROMANS piece begins as a single hide of full-grain leather, selected for its grain and character. Our artisans cut, skive, saddle-stitch and burnish each edge by hand, so no two pieces are ever exactly alike, and each one ages beautifully.</p>
        <button className="btn-ivory" onClick={()=>go('story')}>OUR STORY</button></div>
      <div className="atelier-imgs">
        <img className="a1" src={asset('images/craft/craft-workshop.jpg')} alt="Leather artisan at work"/>
        <img className="a2" src={asset('images/craft/craft-detail.jpg')} alt="Hand stitching detail"/>
      </div>
    </section>
    <section className="section light essentials">
      <div className="ess-text"><p className="eyebrow">ESSENTIALS</p><h2>Small Leather Goods</h2>
        <p>Wallets, card holders and belts in the same full-grain leather as our bags. The quiet essentials, made properly.</p>
        <button className="text-link" onClick={()=>go('shop',{category:'Wallets'})}>VIEW COLLECTION →</button></div>
      <div className="ess-imgs">
        <img src={asset('images/products/prod-wallet.jpg')} alt="Heritage bifold wallet"/>
        <img src={asset('images/products/prod-cardholder.jpg')} alt="Slim card holder"/>
      </div>
    </section>
  </main>
}

function Shop({go,addToBag,wish,toggleWish,quickView,init}){
  const [category,setCategory]=useState(init.category||'All')
  const [gender,setGender]=useState(init.gender||'all')
  const [sort,setSort]=useState('featured')
  const [showFilters,setShowFilters]=useState(!!(init.category||init.gender))
  const query=(init.query||'').toLowerCase()
  const cats=['All',...new Set(PRODUCTS.map(p=>p.category))]
  let list=PRODUCTS.filter(p=>(category==='All'||p.category===category)&&(gender==='all'||p.gender===gender||p.gender==='unisex')&&(!query||(p.name+' '+p.category).toLowerCase().includes(query)))
  if(sort==='low')list=[...list].sort((a,b)=>a.price-b.price)
  if(sort==='high')list=[...list].sort((a,b)=>b.price-a.price)
  if(sort==='name')list=[...list].sort((a,b)=>a.name.localeCompare(b.name))
  return <main className="page">
    <p className="breadcrumb"><button onClick={()=>go('home')}>HOME</button> / SHOP</p>
    <p className="eyebrow">THE COLLECTION</p><h1 className="page-h1">Shop Collections</h1>
    {query&&<p className="muted">Results for “{init.query}”</p>}
    <div className="toolbar">
      <button className="btn-outline small" onClick={()=>setShowFilters(!showFilters)}>FILTERS</button>
      <span className="muted">{list.length} pieces</span>
      <label className="sort">Sort by <select value={sort} onChange={e=>setSort(e.target.value)}>
        <option value="featured">Featured</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option><option value="name">Name</option>
      </select></label>
    </div>
    {showFilters&&<div className="filters">
      <div className="chips">{cats.map(c=><button key={c} className={'chip'+(category===c?' sel':'')} onClick={()=>setCategory(c)}>{c}</button>)}</div>
      <div className="chips">{[['all','All'],['men','Men'],['women','Women']].map(([v,l])=><button key={v} className={'chip'+(gender===v?' sel':'')} onClick={()=>setGender(v)}>{l}</button>)}</div>
    </div>}
    {list.length===0?<p className="empty">No pieces match your search yet. <button className="text-link" onClick={()=>{setCategory('All');setGender('all');go('shop')}}>View all</button></p>
    :<div className="prod-grid three">{list.map(p=><ProductCard key={p.id} p={p} go={go} addToBag={addToBag} wish={wish} toggleWish={toggleWish} quickView={quickView}/>)}</div>}
  </main>
}

function Product({id,go,addToBag,wish,toggleWish,quickView}){
  const p=PRODUCTS.find(x=>x.id===id)||PRODUCTS[0]
  const gallery=[p.img,asset('images/craft/craft-detail.jpg'),asset('images/craft/craft-workshop.jpg')]
  const [idx,setIdx]=useState(0)
  const [colour,setColour]=useState(1)
  const [openAcc,setOpenAcc]=useState(0)
  const related=PRODUCTS.filter(x=>x.id!==p.id&&(x.category===p.category||x.gender===p.gender)).slice(0,3)
  const accs=[
    ['PRODUCT DETAILS',p.details],
    ['MATERIALS & CRAFTSMANSHIP','Full-grain leather, solid brass hardware and hand saddle-stitching throughout. Each edge is painted and burnished by hand in our Dhaka atelier.'],
    ['DIMENSIONS','Proportioned for daily carry. Please contact us on WhatsApp for exact measurements of this piece.'],
    ['SHIPPING & DELIVERY','Dhaka delivery within 24 hours. Nationwide delivery to all 64 districts in 2–3 days. Cash on delivery available.'],
    ['WARRANTY','Every ROMANS piece carries a 1-year craftsmanship warranty covering stitching and hardware.'],
    ['RETURNS & EXCHANGES','Unused pieces may be exchanged within 7 days of delivery. Please keep the original packaging.'],
    ['CARE INSTRUCTIONS','Wipe with a soft dry cloth, condition occasionally with a neutral leather balm, and store away from direct sunlight.'],
  ]
  return <main className="page product-page">
    <p className="breadcrumb"><button onClick={()=>go('home')}>HOME</button> / <button onClick={()=>go('shop')}>SHOP</button> / {p.name.toUpperCase()}</p>
    <div className="product-layout">
      <div className="gallery">
        <div className="thumbs">{gallery.map((g,i)=><button key={i} className={idx===i?'sel':''} onClick={()=>setIdx(i)}><img src={g} alt=""/></button>)}</div>
        <div className="main-img"><img src={gallery[idx]} alt={p.name}/>
          <button className="gal-arrow left" onClick={()=>setIdx((idx+gallery.length-1)%gallery.length)}>‹</button>
          <button className="gal-arrow right" onClick={()=>setIdx((idx+1)%gallery.length)}>›</button>
          <span className="gal-count">{idx+1} / {gallery.length}</span>
        </div>
      </div>
      <div className="details">
        <p className="eyebrow">{p.category.toUpperCase()}</p>
        <h1>{p.name}</h1>
        <p className="sku">SKU {p.sku}</p>
        <p className="muted">{p.desc}</p>
        <p className="detail-price">{fmt(p.price)}</p>
        <p className="label">COLOUR — {COLOURS[colour].name.toUpperCase()}</p>
        <div className="colour-opts">{COLOURS.map((c,i)=><button key={c.name} className={'colour-opt'+(colour===i?' sel':'')} onClick={()=>setColour(i)}><span style={{background:c.hex}}/><em>{c.name}</em></button>)}</div>
        <div className="buy-row">
          <button className="btn-cognac grow" onClick={()=>addToBag(p,COLOURS[colour].name)}>BUY NOW</button>
          <button className="wish-square" onClick={()=>toggleWish(p.id)} aria-label="Wishlist">{I.heart(wish.includes(p.id))}</button>
        </div>
        <button className="btn-dark full" onClick={()=>addToBag(p,COLOURS[colour].name)}>ADD TO BAG</button>
        <div className="trust-grid">
          <div>{I.cash}<span>Cash on Delivery</span></div>
          <div>{I.truck}<span>Nationwide delivery</span></div>
          <div>{I.shield}<span>Secure payment</span></div>
          <div>{I.gem}<span>1-year warranty</span></div>
        </div>
        <div className="accordions">{accs.map(([t,b],i)=><div key={t} className={'acc'+(openAcc===i?' open':'')}>
          <button aria-expanded={openAcc===i} onClick={()=>setOpenAcc(openAcc===i?-1:i)}>{t}<span className="acc-icon" aria-hidden="true">+</span></button>
          <div className="acc-body"><div className="acc-inner"><p>{b}</p></div></div>
        </div>)}</div>
      </div>
    </div>
    <section className="reviews"><h2>Reviews</h2><p className="muted">No verified reviews yet.</p>
      <button className="btn-outline">SHARE YOUR EXPERIENCE</button></section>
    <section className="related"><h2>You may also consider</h2>
      <div className="prod-grid three">{related.map(r=><ProductCard key={r.id} p={r} go={go} addToBag={addToBag} wish={wish} toggleWish={toggleWish} quickView={quickView}/>)}</div></section>
    <div className="sticky-buy"><div><strong>{p.name}</strong><span>{fmt(p.price)}</span></div>
      <button className="btn-cognac" onClick={()=>addToBag(p,COLOURS[colour].name)}>BUY NOW</button></div>
  </main>
}

function Story({go}){
  return <main>
    <section className="page"><p className="breadcrumb"><button onClick={()=>go('home')}>HOME</button> / OUR STORY</p>
      <p className="eyebrow">THE ATELIER</p><h1 className="page-h1">Handcrafted in Dhaka,<br/>made to be inherited.</h1>
      <p className="lead">ROMANS began with a simple conviction: that a bag should be made once, and made properly. In a world of seasons and disposability, we choose full-grain leather, solid brass, and the slow certainty of hand stitching.</p>
    </section>
    <section className="atelier">
      <div className="atelier-text"><p className="eyebrow gold">CRAFTSMANSHIP</p><h2>One hide. One artisan. One piece at a time.</h2>
        <p>Each hide is inspected by hand before a single cut is made. Panels are skived, edges painted in layers, and seams saddle-stitched with waxed thread, a technique that cannot unravel the way machine stitching can.</p>
        <p>The result is a piece that softens, darkens and gains character with use. A patina that belongs to you alone.</p>
        <button className="btn-ivory" onClick={()=>go('shop')}>EXPLORE THE COLLECTION</button></div>
      <div className="atelier-imgs"><img className="a1" src={asset('images/craft/craft-workshop.jpg')} alt="Artisan"/><img className="a2" src={asset('images/craft/craft-detail.jpg')} alt="Detail"/></div>
    </section>
    <section className="section light"><SectionHead eyebrow="OUR PROMISE" title="Considered forms, enduring materials."/>
      <p className="lead">Authentic full-grain leather, a one-year craftsmanship warranty on every piece, and delivery to all 64 districts of Bangladesh with cash on delivery. That is the ROMANS standard.</p>
    </section>
  </main>
}

function Contact(){
  const [sent,setSent]=useState(false)
  return <main className="page">
    <p className="breadcrumb">HOME / CONTACT</p>
    <p className="eyebrow">CUSTOMER CARE</p><h1 className="page-h1">Contact</h1>
    <div className="contact-grid">
      <div>
        <p className="lead">Questions about a piece, an order, or leather care? We reply within one working day.</p>
        <p><span className="label">PHONE / WHATSAPP</span><br/><a href="tel:+8801711461528">+88 01711461528</a></p>
        <p><span className="label">EMAIL</span><br/><a href="mailto:info@dhaka-bd.org">info@dhaka-bd.org</a></p>
        <p><span className="label">ATELIER</span><br/>Dhaka, Bangladesh</p>
      </div>
      {sent?<p className="lead">Thank you. Your message has been noted, we will be in touch shortly.</p>
      :<form className="contact-form" onSubmit={e=>{e.preventDefault();setSent(true)}}>
        <label>Your name<input required placeholder="Full name"/></label>
        <label>Email or phone<input required placeholder="you@example.com"/></label>
        <label>Message<textarea required rows="5" placeholder="How can we help?"/></label>
        <button className="btn-dark">SEND MESSAGE</button>
      </form>}
    </div>
  </main>
}

function CartDrawer({cart,setCart,close,go}){
  const subtotal=cart.reduce((s,i)=>s+i.price*i.qty,0)
  const [giftOpen,setGiftOpen]=useState(false)
  return <div className="drawer-wrap" onClick={close}>
    <aside className="drawer" onClick={e=>e.stopPropagation()}>
      <div className="drawer-head"><h3 className="drawer-title">YOUR BAG ({cart.length})</h3><button className="icon-btn" onClick={close}>{I.x}</button></div>
      {cart.length===0?<div className="drawer-empty"><p className="muted">Your bag is empty.</p><button className="btn-outline" onClick={()=>{close();go('shop')}}>EXPLORE COLLECTION</button></div>
      :<><div className="drawer-items">{cart.map(i=><div key={i.key} className="drawer-item">
          <img src={i.img} alt={i.name}/>
          <div><strong>{i.name}</strong><span>{i.colour}</span><span>{fmt(i.price)}</span>
            <div className="qty"><button onClick={()=>setCart(cart.map(x=>x.key===i.key?{...x,qty:Math.max(1,x.qty-1)}:x))}>−</button><em>{i.qty}</em>
            <button onClick={()=>setCart(cart.map(x=>x.key===i.key?{...x,qty:x.qty+1}:x))}>+</button></div>
          </div>
          <button className="remove" onClick={()=>setCart(cart.filter(x=>x.key!==i.key))}>Remove</button>
        </div>)}</div>
        <div className="drawer-foot">
          <button className="gift-toggle" onClick={()=>setGiftOpen(!giftOpen)}><span>ADD A GIFT NOTE</span><span>{giftOpen?'−':'+'}</span></button>
          {giftOpen&&<textarea className="gift-note" rows="2" placeholder="Handwritten on a ROMANS card — complimentary."/>}
          <div className="subtotal"><span>Subtotal</span><strong>{fmt(subtotal)}</strong></div>
          <p className="muted small">Delivery is confirmed by our team when we call to verify your order.</p>
          <button className="btn-dark full" onClick={()=>{close();go('checkout')}}>PROCEED TO CHECKOUT</button>
          <div className="drawer-actions"><button className="btn-outline" onClick={()=>{close();go('cart')}}>VIEW BAG</button><button className="btn-outline" onClick={()=>{close();go('shop')}}>CONTINUE</button></div>
          <p className="pay-line">COD · BKASH · NAGAD · VISA · MASTERCARD</p></div></>}
    </aside>
  </div>
}

function Qty({i,cart,setCart}){
  return <div className="qty"><button aria-label="Decrease" onClick={()=>setCart(cart.map(x=>x.key===i.key?{...x,qty:Math.max(1,x.qty-1)}:x))}>−</button><em>{i.qty}</em>
  <button aria-label="Increase" onClick={()=>setCart(cart.map(x=>x.key===i.key?{...x,qty:x.qty+1}:x))}>+</button></div>
}

function CartPage({cart,setCart,go}){
  const subtotal=cart.reduce((s,i)=>s+i.price*i.qty,0)
  return <main className="section page-top">
    <p className="eyebrow">YOUR BAG</p><h1 className="page-title">Shopping bag</h1>
    {cart.length===0?<div className="empty-page"><p className="muted">Your bag is empty.</p><button className="btn-outline" onClick={()=>go('shop')}>EXPLORE COLLECTION</button></div>
    :<div className="cart-layout">
      <div className="cart-items">{cart.map(i=>{const prod=PRODUCTS.find(x=>x.id===i.id)||{};return <div key={i.key} className="cart-item">
        <img src={i.img} alt={i.name}/>
        <div className="cart-item-info"><h3>{i.name}</h3>
          <span className="cart-meta">COLOUR: {i.colour.toUpperCase()}</span>
          {prod.sku&&<span className="cart-meta">SKU {prod.sku}</span>}
          <Qty i={i} cart={cart} setCart={setCart}/></div>
        <div className="cart-item-side"><strong>{fmt(i.price*i.qty)}</strong>
          <button className="remove" onClick={()=>setCart(cart.filter(x=>x.key!==i.key))}>Remove</button></div>
      </div>})}</div>
      <aside className="summary-box"><h4>ORDER SUMMARY</h4>
        <div className="sum-row"><span>Subtotal</span><strong>{fmt(subtotal)}</strong></div>
        <p className="muted small">Delivery charges are confirmed by our client care team when we call to verify your order, before anything is dispatched.</p>
        <p className="muted small">Estimated delivery: Dhaka 24–48 hours · Nationwide 2–4 working days.</p>
        <button className="btn-dark full" onClick={()=>go('checkout')}>PROCEED TO CHECKOUT</button>
        <button className="btn-outline full" onClick={()=>go('shop')}>CONTINUE SHOPPING</button>
        <p className="pay-line">Cash on Delivery · bKash · Nagad · Visa · Mastercard</p>
      </aside>
    </div>}
  </main>
}

function CheckoutPage({cart,setCart,go}){
  const [pay,setPay]=useState('cod')
  const [placed,setPlaced]=useState(false)
  const [form,setForm]=useState({name:'',phone:'',address:'',district:'',notes:''})
  const subtotal=cart.reduce((s,i)=>s+i.price*i.qty,0)
  const methods=[
    ['cod','Cash on Delivery','Pay the courier at your door'],
    ['bkash','bKash','Send payment to our merchant number'],
    ['nagad','Nagad','Send payment to our merchant number'],
    ['card','Visa / Mastercard','Card payment confirmed by our team'],
  ]
  const set=(k,v)=>setForm(f=>({...f,[k]:v}))
  if(placed)return <main className="section page-top"><div className="empty-page">
    <p className="eyebrow">ORDER RECEIVED</p><h1 className="page-title">Thank you, {form.name.split(' ')[0]||'friend'}.</h1>
    <p className="muted">Your order request has been received. Our client care team will call {form.phone} shortly to confirm your order, delivery charge{pay!=='cod'?' and payment details':''} before dispatch.</p>
    <button className="btn-outline" onClick={()=>go('shop')}>CONTINUE SHOPPING</button></div></main>
  if(cart.length===0)return <main className="section page-top"><div className="empty-page">
    <p className="eyebrow">CHECKOUT</p><h1 className="page-title">Your bag is empty</h1>
    <button className="btn-outline" onClick={()=>go('shop')}>EXPLORE COLLECTION</button></div></main>
  return <main className="section page-top">
    <p className="eyebrow">CHECKOUT</p><h1 className="page-title">Complete your order</h1>
    <p className="muted checkout-sub">We only ask for what we need to deliver your order. <button className="inline-link" onClick={()=>go('cart')}>Edit your bag</button></p>
    <form className="checkout-layout" onSubmit={e=>{e.preventDefault();setPlaced(true);setCart([]);window.scrollTo({top:0})}}>
      <div className="checkout-form">
        <h4 className="form-section">DELIVERY DETAILS</h4>
        <div className="form-row">
          <label>Full name<input required value={form.name} onChange={e=>set('name',e.target.value)}/></label>
          <label>Mobile number<input required inputMode="tel" placeholder="01XXXXXXXXX" value={form.phone} onChange={e=>set('phone',e.target.value)}/></label>
        </div>
        <label>Delivery address<textarea required rows="3" placeholder="House, road, area" value={form.address} onChange={e=>set('address',e.target.value)}/></label>
        <label>District / Area<input required placeholder="e.g. Dhaka — Gulshan" value={form.district} onChange={e=>set('district',e.target.value)}/></label>
        <label>Order notes (optional)<textarea rows="2" placeholder="Delivery instructions, preferred call time, gift message." value={form.notes} onChange={e=>set('notes',e.target.value)}/></label>
        <h4 className="form-section">PAYMENT METHOD</h4>
        <div className="pay-grid">{methods.map(([id,label,sub])=>
          <button type="button" key={id} className={'pay-card'+(pay===id?' sel':'')} onClick={()=>setPay(id)}><strong>{label}</strong><span>{sub}</span></button>)}</div>
        {pay!=='cod'&&<p className="pay-callout">Place the order first. Our client care team will call you on the number above and share the payment details for {methods.find(m=>m[0]===pay)[1]}.</p>}
      </div>
      <aside className="summary-box"><h4>ORDER SUMMARY</h4>
        {cart.map(i=><div key={i.key} className="sum-item"><img src={i.img} alt={i.name}/>
          <div><strong>{i.name}</strong><span>{i.colour} · Qty {i.qty}</span></div><strong>{fmt(i.price*i.qty)}</strong></div>)}
        <div className="sum-row total"><span>Subtotal</span><strong>{fmt(subtotal)}</strong></div>
        <p className="muted small">Delivery charges are confirmed on your order call.</p>
        <button type="submit" className="btn-dark full place-order">PLACE ORDER</button>
        <p className="trust-line">Your details are used only to fulfil this order</p>
        <p className="trust-line">Dhaka 24–48h · Nationwide 2–4 working days</p>
      </aside>
    </form>
  </main>
}

function Footer({go}){
  return <footer className="footer">
    <div className="footer-grid">
      <div><img className="footer-logo" src={asset('images/brand/romans_logo_1.png')} alt="ROMANS"/>
        <p>Premium full-grain leather goods, handcrafted in Dhaka. Defining elegance, one piece at a time.</p>
        <div className="socials"><a href="#" aria-label="Instagram">{I.ig}</a><a href="#" aria-label="Facebook">{I.fb}</a></div></div>
      <div><h4>SHOP</h4>{[['Men',{gender:'men'}],['Women',{gender:'women'}],['Bags',{category:'Laptop Totes'}],['Wallets',{category:'Wallets'}],['Accessories',{category:'Accessories'}]].map(([l,e])=><button key={l} onClick={()=>go('shop',e)}>{l}</button>)}</div>
      <div><h4>CUSTOMER CARE</h4>{['Contact','Shipping','Returns & Exchanges','Warranty & Leather Care','Order Tracking'].map(l=><button key={l} onClick={()=>go('contact')}>{l}</button>)}</div>
      <div><h4>ABOUT</h4><button onClick={()=>go('story')}>Our Story</button><button onClick={()=>go('story')}>Craftsmanship</button>
        <p className="footer-contact">+88 01711461528<br/>info@dhaka-bd.org<br/>Dhaka, Bangladesh</p></div>
    </div>
    <div className="footer-bar"><span>© 2026 ROMANS</span><span>Privacy · Terms &amp; Conditions</span><span>Cash on Delivery · bKash · Nagad · Visa · Mastercard</span><span>Design &amp; developed by <a className="footer-credit" href="https://dhaka-bd.org" target="_blank" rel="noreferrer">dhaka-bd.org</a></span></div>
  </footer>
}
