// ===== PAGES.JSX — Main Page Components (Home, Cart, Analytics, Explore) =====

const { useState, useEffect, useMemo } = React;

// ===== HOME PAGE =====
const HomePage = ({ activeTab, setActiveTab, searchQuery, setSearchQuery, searchLocation, setSearchLocation, cart, toggleCart, wishlist, toggleWishlist, onNavigate, addBundleToCart, lang }) => {
    
    const [sortBy, setSortBy] = useState('relevance'); // relevance, priceLowHigh, priceHighLow, rating
    const [currentBanner, setCurrentBanner] = useState(0);

    const banners = [
        { id: 1, img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80', text: 'Mega Festival Sale - Up to 50% Off' },
        { id: 2, img: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80', text: 'Book Flights with ZERO Convenience Fee' },
        { id: 3, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80', text: 'New Fashion Arrivals + 10% Extra NeuCoins' },
        { id: 4, img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80', text: 'Pharmacy Essentials - FLAT 15% Cashback' },
        { id: 5, img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80', text: 'Order Premium Food - Delivered in 30 Mins' }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentBanner((prev) => (prev + 1) % banners.length);
        }, 3500);
        return () => clearInterval(interval);
    }, [banners.length]);

    // Derived Data
    const allData = useMemo(() => [...FLIGHTS_DATA, ...HOTELS_DATA, ...SHOPPING_DATA, ...FOOD_DATA, ...ESSENTIALS_DATA], []);
    
    const filteredData = useMemo(() => {
        let items = [];
        if (activeTab === 'all') items = allData;
        else if (activeTab === 'flights') items = FLIGHTS_DATA;
        else if (activeTab === 'hotels') items = HOTELS_DATA;
        else if (activeTab === 'shopping') items = SHOPPING_DATA;
        else if (activeTab === 'food') items = FOOD_DATA;
        else if (activeTab === 'essentials') items = ESSENTIALS_DATA;
        else if (activeTab === 'medicines') items = MEDICINES_DATA;

        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            items = items.filter(item => 
                String(item.name || item.fromCity || item.toCity || item.brand || '').toLowerCase().includes(q)
            );
        }
        
        if (sortBy === 'priceLowHigh') items.sort((a,b) => a.price - b.price);
        if (sortBy === 'priceHighLow') items.sort((a,b) => b.price - a.price);
        if (sortBy === 'rating') items.sort((a,b) => (b.rating || 0) - (a.rating || 0));

        return items;
    }, [activeTab, searchQuery, sortBy, allData]);

    return (
        <div className="page" id="page-home">
            {/* CAROUSEL BANNER */}
            <div style={{position: 'relative', width: '100%', height: '350px', overflow: 'hidden', marginTop: '10px'}}>
                {banners.map((b, index) => (
                    <div key={b.id} style={{
                        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                        opacity: index === currentBanner ? 1 : 0, transition: 'opacity 0.8s ease-in-out',
                        backgroundImage: `url(${b.img})`, backgroundSize: 'cover', backgroundPosition: 'center',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <div style={{background: 'rgba(0,0,0,0.5)', padding: '20px 40px', borderRadius: '12px', backdropFilter: 'blur(8px)'}}>
                            <h2 style={{color: '#fff', fontSize: '2rem', fontFamily: 'Outfit'}}>{b.text}</h2>
                        </div>
                    </div>
                ))}
                <div style={{position: 'absolute', bottom: '20px', width: '100%', display: 'flex', justifyContent: 'center', gap: '8px'}}>
                    {banners.map((_, idx) => (
                        <div key={idx} onClick={()=>setCurrentBanner(idx)} style={{ width: '10px', height: '10px', borderRadius: '50%', background: currentBanner === idx ? '#fff' : 'rgba(255,255,255,0.5)', cursor: 'pointer' }}></div>
                    ))}
                </div>
            </div>

            {/* TAB NAVIGATION */}
            <div className="tabs-bar">
                <div className="tabs-container">
                    <button className={`tab-btn ${activeTab==='all'?'active':''}`} onClick={()=>setActiveTab('all')}>
                        <span className="tab-icon">🌐</span> {window.t('all', lang)}
                    </button>
                    <button className={`tab-btn ${activeTab==='flights'?'active':''}`} onClick={()=>setActiveTab('flights')}>
                        <span className="tab-icon">✈️</span> {window.t('flights', lang)}
                    </button>
                    <button className={`tab-btn ${activeTab==='hotels'?'active':''}`} onClick={()=>setActiveTab('hotels')}>
                        <span className="tab-icon">🏨</span> {window.t('hotels', lang)}
                    </button>
                    <button className={`tab-btn ${activeTab==='shopping'?'active':''}`} onClick={()=>setActiveTab('shopping')}>
                        <span className="tab-icon">🛍️</span> {window.t('shopping', lang)}
                    </button>
                    <button className={`tab-btn ${activeTab==='food'?'active':''}`} onClick={()=>setActiveTab('food')}>
                        <span className="tab-icon">🍔</span> {window.t('food', lang)}
                    </button>
                    <button className={`tab-btn ${activeTab==='essentials'?'active':''}`} onClick={()=>setActiveTab('essentials')}>
                        <span className="tab-icon">🛒</span> {window.t('essentials', lang)}
                    </button>
                    <button className={`tab-btn ${activeTab==='medicines'?'active':''}`} onClick={()=>setActiveTab('medicines')}>
                        <span className="tab-icon">💊</span> {window.t('medicines', lang)}
                    </button>
                </div>
            </div>

            {/* MAIN CONTENT AREA */}
            <div className="container tab-content">
                
                {/* Search Bar & Filters */}
                <div className="search-bar" style={{display: 'flex', gap: '15px', alignItems: 'center', marginBottom: '28px', flexWrap: 'wrap'}}>
                    <input type="text" className="search-input" style={{flex: 2}} placeholder={`${window.t('search', lang)} ${activeTab}...`} value={searchQuery} onChange={e=>setSearchQuery(e.target.value)} />
                    
                    <select className="search-select" style={{flex: 1}} value={sortBy} onChange={e=>setSortBy(e.target.value)}>
                        <option value="relevance">Sort by: Relevance</option>
                        <option value="priceLowHigh">Price: Low to High</option>
                        <option value="priceHighLow">Price: High to Low</option>
                        <option value="rating">Top Rated</option>
                    </select>
                </div>

                <div className="cards-grid cols-4">
                    {filteredData.map(item => (
                        <window.ProductCard 
                            key={item.id} 
                            item={item} 
                            isAdded={cart.some(c=>c.id===item.id)}
                            onToggle={toggleCart}
                            onExplore={(item) => onNavigate('explore', item)}
                            isWishlisted={wishlist?.some(w=>w.id===item.id)}
                            onWishlist={toggleWishlist}
                            lang={lang}
                        />
                    ))}
                </div>
                
                {filteredData.length === 0 && (
                    <div style={{textAlign:'center', padding:'40px', color:'var(--text-muted)'}}>
                        No items found matching your search.
                    </div>
                )}
            </div>
        </div>
    );
};

// ===== EXPLORE PAGE =====
const ExplorePage = ({ item, onBack, cart, toggleCart, wishlist, toggleWishlist, lang }) => {
    const isAdded = cart.some(c => c.id === item.id);
    const title = window.tName(item.name, lang) || `${window.tName(item.fromCity, lang)} ➔ ${window.tName(item.toCity, lang)}`;
    
    return (
        <div className="page explore-page container">
            <button className="explore-back" onClick={onBack}>← Back to Catalog</button>
            
            <div className="explore-hero">
                <img src={item.image} alt={title} className="explore-hero-img" onError={(e) => {e.target.style.display='none'}}/>
                <div className="explore-hero-info">
                    <div style={{color:'var(--primary-400)', fontSize:'0.8rem', fontWeight:'600', textTransform:'uppercase', letterSpacing:'1px', marginBottom:'8px'}}>
                        {item.category || (item.airline ? 'Aviation' : 'Hospitality')}
                    </div>
                    <h1>{title}</h1>
                    <p style={{color:'var(--text-secondary)', marginBottom:'20px'}}>
                        {item.description || item.brand || item.restaurant || item.airline || 'Premium quality service vetted by Tata Neu.'}
                    </p>
                    
                    <div className="explore-hero-meta">
                        {item.rating && <div className="meta-pill">★ {item.rating} Rating</div>}
                        {item.duration && <div className="meta-pill">⏱️ {item.duration}</div>}
                        {item.cuisine && <div className="meta-pill">🍽️ {item.cuisine}</div>}
                        <div className="meta-pill">🪙 Earn {item.neucoins} NeuCoins</div>
                    </div>

                    {item.amenities && (
                        <div style={{marginTop:'20px'}}>
                            <h4 style={{marginBottom:'10px'}}>Highlights</h4>
                            <div style={{display:'flex', gap:'8px', flexWrap:'wrap'}}>
                                {item.amenities.map((am, i) => <span key={i} className="card-amenity">{am}</span>)}
                            </div>
                        </div>
                    )}

                    <div style={{marginTop:'20px'}}>
                        <h4 style={{marginBottom:'10px'}}>⭐ {window.t('reviews', lang)}</h4>
                        <div style={{background:'var(--bg-card)', padding:'15px', borderRadius:'var(--radius-md)', border:'1px solid var(--border-subtle)'}}>
                            <div style={{display:'flex', justifyContent:'space-between', marginBottom:'10px'}}>
                                <strong style={{fontSize:'0.9rem'}}>{item.stars ? 'John D.' : 'Sneha K.'}</strong>
                                <span style={{color:'var(--gold)', fontSize:'0.8rem'}}>★★★★★</span>
                            </div>
                            <p style={{fontSize:'0.85rem', color:'var(--text-secondary)'}}>
                                {isAdded ? 'Highly recommended! Fast delivery and exceptional quality.' : 'Absolutely loved the experience. Would definitely book again.'}
                            </p>
                        </div>
                    </div>

                    <div className="explore-price-block" style={{marginTop:'20px'}}>
                        <div className="explore-price-row">
                            <span className="explore-price">₹{item.price.toLocaleString()}</span>
                            {item.originalPrice && <span style={{textDecoration:'line-through', color:'var(--text-muted)'}}>₹{item.originalPrice}</span>}
                        </div>
                        
                        <button className={`btn-primary ${isAdded?'added':''}`} style={{width:'100%', justifyContent:'center'}} onClick={()=>toggleCart(item)}>
                            {isAdded ? '✓ Added to Cart' : 'Add to Cart'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// ===== CART PAGE =====
const CartPage = ({ cart, toggleCart, neucoins, onCheckout, onNavigate, lang }) => {
    const [couponCode, setCouponCode] = useState('');
    const [appliedCoupon, setAppliedCoupon] = useState(null);

    const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    const earnedCoins = cart.reduce((sum, item) => sum + item.neucoins, 0);
    
    // Auto-redeem up to 15% of cart value or max available coins
    const maxRedeemable = Math.floor(subtotal * 0.15);
    const coinsToRedeem = Math.min(neucoins, maxRedeemable); 
    
    // Calculate Coupon Discount
    let couponDiscount = 0;
    if (appliedCoupon) {
        if (subtotal >= appliedCoupon.minOrder) {
            if (appliedCoupon.type === 'flat') {
                couponDiscount = appliedCoupon.value;
            } else if (appliedCoupon.type === 'percent') {
                couponDiscount = Math.min(Math.floor(subtotal * (appliedCoupon.value / 100)), appliedCoupon.maxDiscount);
            }
        }
    }

    const finalTotal = subtotal - coinsToRedeem - couponDiscount;

    const handleApplyCoupon = () => {
        const code = couponCode.toUpperCase();
        const config = COUPONS[code];
        if (!config) {
            window.showToast('Invalid coupon code');
            return;
        }
        if (subtotal < config.minOrder) {
            window.showToast(`Minimum order ₹${config.minOrder} required`);
            return;
        }
        setAppliedCoupon(config);
        setCouponCode('');
        window.showToast('Coupon applied!');
    };

    return (
        <div className="page cart-page container">
            <div className="section-header">
                <h2>🛒 Your Unified Cart</h2>
                <p>Review items from across all categories</p>
            </div>

            <div className="cart-layout">
                <div className="cart-items">
                    {cart.length === 0 ? (
                        <div className="cart-empty">
                            <div className="cart-empty-icon">📂</div>
                            <h3>Your cart is empty</h3>
                            <p>Explore flights, hotels, or shopping to build your journey.</p>
                            <button className="btn-secondary" onClick={()=>onNavigate('home')}>Explore Catalog</button>
                        </div>
                    ) : (
                        cart.map((item, idx) => (
                            <div key={item.id} className="cart-item" style={{animationDelay:`${idx*0.05}s`}}>
                                <img src={item.image} className="cart-item-img"/>
                                <div className="cart-item-info">
                                    <div className="cart-item-title">{item.name || `${item.fromCity} to ${item.toCity}`}</div>
                                    <div className="cart-item-cat">{item.category || (item.airline?'Flight':'Hotel')}</div>
                                    <div className="cart-item-price">₹{item.price.toLocaleString()}</div>
                                    <div className="cart-item-coins">+₹{item.neucoins} NeuCoins</div>
                                </div>
                                <button className="btn-remove" onClick={()=>toggleCart(item)}>✕</button>
                            </div>
                        ))
                    )}
                </div>

                {cart.length > 0 && (
                    <div className="cart-summary-card">
                        <h3>Order Summary</h3>
                        
                        <div className="coupon-input-row">
                            <input type="text" placeholder="Have a coupon code?" value={couponCode} onChange={e=>setCouponCode(e.target.value)} />
                            <button className="btn-apply-coupon" onClick={handleApplyCoupon}>Apply</button>
                        </div>

                        {appliedCoupon && (
                            <div className="applied-coupon">
                                <div>
                                    <span className="coupon-name">{appliedCoupon.code}</span>
                                    <span style={{display:'block', fontSize:'0.7rem'}}>{appliedCoupon.desc}</span>
                                </div>
                                <button className="coupon-remove" onClick={()=>setAppliedCoupon(null)}>Remove</button>
                            </div>
                        )}

                        <div className="summary-rows">
                            <div className="summary-row"><span>Subtotal ({cart.length} items)</span><span>₹{subtotal.toLocaleString()}</span></div>
                            <div className="summary-row gold"><span>🪙 Earned (This Order)</span><span>+₹{earnedCoins.toLocaleString()}</span></div>
                            <div className="summary-row gold"><span>🪙 Redeemed Balance</span><span>-₹{coinsToRedeem.toLocaleString()}</span></div>
                            {couponDiscount > 0 && (
                                <div className="summary-row" style={{color:'var(--emerald)'}}><span>Discount ({appliedCoupon.code})</span><span>-₹{couponDiscount.toLocaleString()}</span></div>
                            )}
                            <div className="summary-divider"></div>
                            <div className="summary-row total"><span>Total Payable</span><span>₹{finalTotal.toLocaleString()}</span></div>
                        </div>

                        <div className="savings-badge">
                            🎉 <strong>You save ₹{(coinsToRedeem+couponDiscount).toLocaleString()}!</strong>
                        </div>

                        <button className="btn-checkout" onClick={()=>onCheckout(finalTotal, earnedCoins, coinsToRedeem)}>
                            Checkout & Earn NeuCoins →
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

// ===== ANALYTICS PAGE =====
const AnalyticsPage = () => {
    return (
        <div className="page analytics-page container">
            <div className="section-header">
                <h2>📊 TATA NEU Dashboard</h2>
                <p>Platform wide engagement metrics for Neu Journey</p>
            </div>

            <div className="stats-grid">
                <div className="stat-card"><div className="stat-icon">🔄</div><div><div className="stat-val">{PRELOADED_ANALYTICS.crossCategoryTransactions}</div><div className="stat-label">Cross-Cat Orders</div></div></div>
                <div className="stat-card"><div className="stat-icon" style={{color:'var(--gold)'}}>🪙</div><div><div className="stat-val">₹84k+</div><div className="stat-label">Coins Redeemed</div></div></div>
                <div className="stat-card"><div className="stat-icon">✈️</div><div><div className="stat-val">{PRELOADED_ANALYTICS.totalBookings}</div><div className="stat-label">Total Bookings</div></div></div>
                <div className="stat-card"><div className="stat-icon" style={{color:'var(--emerald)'}}>📈</div><div><div className="stat-val">{PRELOADED_ANALYTICS.engagementRate}%</div><div className="stat-label">Cross-Sell Rate</div></div></div>
                <div className="stat-card"><div className="stat-icon" style={{color:'var(--pink)'}}>🏷️</div><div><div className="stat-val">4.2k</div><div className="stat-label">Coupons Used</div></div></div>
            </div>

            <div className="compare-grid">
                <div className="compare-card before">
                    <div className="compare-badge">Before</div>
                    <h4>Traditional Approach</h4>
                    <ul className="compare-list">
                        <li>❌ Separate apps for Flight, Hotel, Food, Shop</li>
                        <li>❌ Disjointed loyalty programs</li>
                        <li>❌ Manual planning and research</li>
                        <li>❌ Higher cognitive load on user</li>
                    </ul>
                    <div className="compare-metric">
                        <span className="m-label">Avg. Cross-category</span>
                        <span className="m-val bad">1.2 categories</span>
                    </div>
                </div>
                <div className="compare-card after">
                    <div className="compare-badge">After (Neu Journey)</div>
                    <h4>Unified Super App</h4>
                    <ul className="compare-list">
                        <li>✅ Single Universal Cart checkout</li>
                        <li>✅ Shared NeuCoins currency ecosystem</li>
                        <li>✅ AI-Driven contextual recommendations</li>
                        <li>✅ Seamless one-tap ecosystem bundles</li>
                    </ul>
                    <div className="compare-metric">
                        <span className="m-label">Avg. Cross-category</span>
                        <span className="m-val good">3.8 categories</span>
                    </div>
                </div>
            </div>
            
            <div style={{background:'var(--bg-card)', padding:'24px', borderRadius:'var(--radius-xl)', border:'1px solid var(--border-subtle)'}}>
                <h3 style={{fontFamily:'Outfit', marginBottom:'20px'}}>Category Engagement</h3>
                <div className="category-bars">
                    {Object.entries(PRELOADED_ANALYTICS.categories).map(([name, val]) => (
                        <div key={name} className="bar-item">
                            <div className="bar-label">{name}</div>
                            <div className="bar-track">
                                <div className={`bar-fill ${name.toLowerCase()}`} style={{width: `${(val/312)*100}%`}}></div>
                            </div>
                            <div className="bar-val">{val}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// ===== SUCCESS MODAL =====
const SuccessModal = ({ data, onClose }) => {
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={e=>e.stopPropagation()}>
                <div className="confetti-wrap">
                    {[...Array(30)].map((_,i) => (
                        <div key={i} className="confetti-piece" style={{
                            backgroundColor: ['#7c3aed','#f59e0b','#10b981','#f43f5e','#0ea5e9'][i%5],
                            '--tx': `${(Math.random()-0.5)*200}px`,
                            '--ty': `${(Math.random()-0.5)*200}px`,
                            '--rot': `${Math.random()*720}deg`,
                            animationDelay: `${Math.random()*0.3}s`
                        }}></div>
                    ))}
                </div>
                
                <div className="success-circle">
                    <svg viewBox="0 0 52 52">
                        <circle className="circle-bg" cx="26" cy="26" r="25"/>
                        <path className="check-mark" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
                    </svg>
                </div>
                
                <h2>{data.title}</h2>
                <p>
                    {data.checkout ? 'Your journey is confirmed and items ordered successfully!' 
                    : `Successfully added ${data.itemsAdded} recommended item${data.itemsAdded>1?'s':''} to cart.`}
                </p>
                
                <div className="modal-coins">
                    🪙 +₹{data.coinsEarned.toLocaleString()} NeuCoins Earned!
                </div>
                
                <div>
                    <button className="btn-modal" onClick={onClose}>
                        {data.checkout ? 'Back to Home' : 'Continue Shopping'}
                    </button>
                </div>
            </div>
        </div>
    );
};

// ===== PROFILE PAGE =====
const ProfilePage = ({ user, userData, setUserData, onLogout, lang, wishlist = [] }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [activeView, setActiveView] = useState('main');
    const [name, setName] = useState(userData?.name || '');
    const [mobile, setMobile] = useState(userData?.mobile || '');
    const [location, setLocation] = useState(userData?.location || '');
    const [loading, setLoading] = useState(false);
    const [chatInput, setChatInput] = useState('');
    const [chatLog, setChatLog] = useState(userData?.chatLog || [
        { sender: 'ai', text: "Hi! I'm Neu AI. Ask me about your orders, NeuCoins, or recommendations!" }
    ]);

    // Sync state if userData loads late
    useEffect(() => {
        if(userData) {
            setName(userData.name || '');
            setMobile(userData.mobile || '');
            setLocation(userData.location || '');
            if(userData.chatLog && chatLog.length === 1) setChatLog(userData.chatLog);
        }
    }, [userData]);

    const handleSave = async () => {
        setLoading(true);
        try {
            await window.db.collection('users').doc(user.uid).update({
                name, mobile, location
            });
            if(user.displayName !== name) {
                await user.updateProfile({displayName: name});
            }
            if(setUserData) {
                setUserData(prev => ({...prev, name, mobile, location}));
            }
            setIsEditing(false);
            window.showToast("Profile updated successfully! ✅");
        } catch(err) {
            window.showToast("Failed to update profile.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (activeView === 'wishlist') {
        const ordersList = userData?.orders || [];
        return (
            <div className="page container" style={{padding: '40px 0'}}>
                <button className="btn-secondary" onClick={()=>setActiveView('main')}>← Back to Profile</button>
                
                <div style={{marginTop: '20px', background:'var(--bg-card)', padding:'30px', borderRadius:'var(--radius-xl)'}}>
                    <h2>📦 {window.t('orders', lang)}</h2>
                    {!ordersList || ordersList.length === 0 ? (
                        <div className="cart-empty" style={{marginTop:'30px'}}>
                            <div className="cart-empty-icon">📦</div>
                            <h3>No recent orders</h3>
                            <p>Your future bookings and purchases will appear here.</p>
                        </div>
                    ) : (
                        <div style={{marginTop:'20px', display:'flex', flexDirection:'column', gap:'15px'}}>
                            {ordersList.map(order => (
                                <div key={order.id} style={{background:'rgba(255,255,255,0.05)', padding:'15px', borderRadius:'8px', border:'1px solid var(--border-subtle)'}}>
                                    <div style={{display:'flex', justifyContent:'space-between', borderBottom:'1px solid rgba(255,255,255,0.1)', paddingBottom:'10px', marginBottom:'10px'}}>
                                        <strong>{order.id}</strong>
                                        <span style={{color:'var(--text-secondary)'}}>{new Date(order.date).toLocaleDateString()}</span>
                                    </div>
                                    <div style={{color:'var(--gold)', fontWeight:'bold', marginBottom:'10px'}}>Total: ₹{(order.total).toLocaleString()} (Earned: 🪙{order.earned})</div>
                                    <div style={{display:'flex', gap:'10px', flexWrap:'wrap'}}>
                                        {order.items.map(i => (
                                            <div key={i.id} style={{fontSize:'0.85rem', background:'rgba(0,0,0,0.3)', padding:'4px 8px', borderRadius:'4px'}}>{window.tName(i.name, lang)}</div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div style={{marginTop: '20px', background:'var(--bg-card)', padding:'30px', borderRadius:'var(--radius-xl)'}}>
                    <h2>❤️ {window.t('wishlist', lang)}</h2>
                    {!userData?.wishlist || userData.wishlist.length === 0 ? (
                        <div className="cart-empty" style={{marginTop:'30px'}}>
                            <div className="cart-empty-icon">❤️</div>
                            <h3>Your Wishlist is empty</h3>
                            <p>Explore the catalog and tap the heart icon to save items.</p>
                        </div>
                    ) : (
                        <div style={{marginTop:'20px', display:'flex', flexDirection:'column', gap:'15px'}}>
                            {userData.wishlist.map(item => (
                                <div key={item.id} style={{display:'flex', alignItems:'center', background:'rgba(255,255,255,0.05)', padding:'15px', borderRadius:'8px'}}>
                                    <img src={item.image} alt={item.name} style={{width:'60px', height:'60px', borderRadius:'8px', objectFit:'cover', marginRight:'15px'}}/>
                                    <div>
                                        <h4 style={{margin:0}}>{window.tName(item.name || `${item.fromCity} ➔ ${item.toCity}`, lang)}</h4>
                                        <div style={{color:'var(--gold)', fontSize:'0.9rem'}}>₹{(item.price).toLocaleString()}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        );
    }

    if (activeView === 'ai') {
        const handleAiSend = () => {
            if(!chatInput.trim()) return;
            const msg = chatInput.trim();
            const newLog = [...chatLog, {sender:'user', text:msg}];
            setChatLog(newLog);
            if(user) window.db.collection('users').doc(user.uid).update({ chatLog: newLog });

            setChatInput('');
            setTimeout(() => {
                const replyString = window.generateAiResponse(msg, userData);
                const aiReply = {sender:'ai', text: replyString};
                setChatLog(prev => {
                    const finalLog = [...prev, aiReply];
                    if(user) window.db.collection('users').doc(user.uid).update({ chatLog: finalLog });
                    if(setUserData) setUserData(d => ({...d, chatLog: finalLog}));
                    return finalLog;
                });
            }, 800);
        };
        return (
            <div className="page container" style={{padding: '40px 0'}}>
                <button className="btn-secondary" onClick={()=>setActiveView('main')}>← Back to Profile</button>
                <div style={{marginTop: '20px', background:'var(--bg-card)', padding:'30px', borderRadius:'var(--radius-xl)'}}>
                    <h2>🤖 AI {window.t('help', lang)}</h2>
                    <div style={{height:'350px', background:'rgba(0,0,0,0.2)', borderRadius:'12px', marginTop:'20px', padding:'20px', display:'flex', flexDirection:'column', justifyContent:'flex-end'}}>
                        <div style={{flex: 1, overflowY:'auto', display:'flex', flexDirection:'column', gap:'10px', marginBottom:'20px'}}>
                            {chatLog.map((c, i) => (
                                <div key={i} style={{alignSelf: c.sender==='ai'?'flex-start':'flex-end', background: c.sender==='ai'?'var(--primary-600)':'var(--rose)', padding:'12px', borderRadius: c.sender==='ai'?'12px 12px 12px 0':'12px 12px 0 12px', color:'#fff', maxWidth:'80%'}}>
                                    {c.text}
                                </div>
                            ))}
                        </div>
                        <input type="text" value={chatInput} onChange={e=>setChatInput(e.target.value)} placeholder="Type your query and press Enter..." style={{width:'100%', padding:'15px', borderRadius:'8px', border:'none', outline:'none', background:'#fff', color:'#000'}} onKeyDown={(e) => {
                            if(e.key === 'Enter') { handleAiSend(); }
                        }}/>
                    </div>
                </div>
            </div>
        );
    }

    if (activeView === 'coupons') {
        const handleClaim = (code) => {
            const current = userData?.savedCoupons || [];
            if(current.includes(code)) return;
            const updated = [...current, code];
            if(setUserData) setUserData(d => ({...d, savedCoupons: updated}));
            if(user) window.db.collection('users').doc(user.uid).update({ savedCoupons: updated });
            window.showToast('Coupon securely saved to your account! 🏷️');
        };

        return (
            <div className="page container" style={{padding: '40px 0'}}>
                <button className="btn-secondary" onClick={()=>setActiveView('main')}>← Back to Profile</button>
                <div style={{marginTop: '20px', background:'var(--bg-card)', padding:'30px', borderRadius:'var(--radius-xl)'}}>
                    <h2>🏷️ {window.t('coupons', lang)}</h2>
                    <div style={{display:'flex', flexDirection:'column', gap:'15px', marginTop:'20px'}}>
                        {['FLY500 (₹500 Off)', 'WELCOME (₹200 Off)', 'STYLE15 (15% Off Fashion)'].map(c => {
                            const code = c.split(' ')[0];
                            const isSaved = userData?.savedCoupons?.includes(code);
                            return (
                                <div key={code} style={{display:'flex', justifyContent:'space-between', alignItems:'center', background: 'rgba(255,255,255,0.05)', padding:'15px', borderRadius:'8px', border:'1px dashed var(--gold)'}}>
                                    <div>
                                        <strong style={{color:'var(--gold)'}}>{code}</strong>
                                        <span style={{display:'block', fontSize:'0.9rem', color:'var(--text-secondary)'}}>{c.split(' ').slice(1).join(' ')}</span>
                                    </div>
                                    <button className={isSaved ? 'btn-secondary' : 'btn-primary'} style={{padding:'6px 12px', fontSize:'0.85rem'}} onClick={()=>handleClaim(code)} disabled={isSaved}>
                                        {isSaved ? 'Claimed ✓' : 'Save to Acct'}
                                    </button>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        );
    }

    if (activeView === 'privacy') {
        const privacy = userData?.privacy || { location: true, analytics: true, marketing: false };
        const togglePrivacy = (key) => {
            const updated = { ...privacy, [key]: !privacy[key] };
            if(setUserData) setUserData(d => ({...d, privacy: updated}));
            if(user) window.db.collection('users').doc(user.uid).update({ privacy: updated });
            window.showToast('Privacy preferences updated securely.');
        };

        return (
            <div className="page container" style={{padding: '40px 0'}}>
                <button className="btn-secondary" onClick={()=>setActiveView('main')}>← Back to Profile</button>
                <div style={{marginTop: '20px', background:'var(--bg-card)', padding:'30px', borderRadius:'var(--radius-xl)'}}>
                    <h2>🛡️ {window.t('privacy', lang)}</h2>
                    <p style={{color:'var(--text-secondary)', marginBottom:'20px'}}>Control how Neu Journey uses your data to personalize your Super App experience.</p>
                    <div style={{display:'flex', flexDirection:'column', gap:'15px'}}>
                        {Object.entries(privacy).map(([key, val]) => (
                            <div key={key} style={{display:'flex', justifyContent:'space-between', alignItems:'center', background:'rgba(255,255,255,0.05)', padding:'15px', borderRadius:'8px'}}>
                                <span style={{textTransform:'capitalize', fontSize:'1.1rem'}}>{key} Tracking & Sharing</span>
                                <button className={val ? 'btn-primary' : 'btn-secondary'} onClick={()=>togglePrivacy(key)} style={{padding:'6px 12px'}}>
                                    {val ? 'Enabled' : 'Disabled'}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="page container" style={{padding: '40px 0'}}>
            <div className="section-header" style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <div>
                    <h2>👤 {window.t('profile', lang)}</h2>
                    <p>Manage your account settings and details</p>
                </div>
                {!isEditing ? (
                    <button className="btn-primary" style={{padding: '8px 16px', borderRadius: '20px'}} onClick={()=>setIsEditing(true)}>Edit Profile</button>
                ) : (
                    <div style={{display:'flex', gap:'10px'}}>
                        <button className="btn-secondary" style={{padding: '8px 16px', borderRadius: '20px'}} onClick={()=>setIsEditing(false)} disabled={loading}>Cancel</button>
                        <button className="btn-primary" style={{padding: '8px 16px', borderRadius: '20px'}} onClick={handleSave} disabled={loading}>{loading ? 'Saving...' : 'Save Changes'}</button>
                    </div>
                )}
            </div>
            
            <div style={{maxWidth: '600px', margin: '0 auto', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-xl)', padding: '32px'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '32px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '24px'}}>
                    <div style={{width: '80px', height: '80px', borderRadius: '50%', background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 'bold', color: '#fff'}}>
                        {user?.email?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        {isEditing ? (
                            <input type="text" value={name} onChange={e=>setName(e.target.value)} style={{fontSize: '1.4rem', fontWeight:'bold', background:'rgba(255,255,255,0.1)', border:'1px solid var(--border-subtle)', color:'#fff', padding:'5px 10px', borderRadius:'5px'}} />
                        ) : (
                            <h3 style={{fontSize: '1.4rem'}}>{userData?.name || 'Neu User'}</h3>
                        )}
                        <p style={{color: 'var(--text-secondary)'}}>{user?.email}</p>
                    </div>
                </div>

                <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
                    <div className="input-group">
                        <label>Mobile Number</label>
                        {isEditing ? (
                            <input type="tel" value={mobile} onChange={e=>setMobile(e.target.value)} placeholder="Enter mobile number" style={{padding: '12px 14px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--primary-500)', borderRadius: 'var(--radius-md)', color: '#fff'}} />
                        ) : (
                            <div style={{padding: '12px 14px', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-md)', color: 'var(--text-secondary)'}}>
                                {userData?.mobile || 'Not Provided'}
                            </div>
                        )}
                    </div>
                    
                    <div className="input-group">
                        <label>Default Delivery Location</label>
                        {isEditing ? (
                            <input type="text" value={location} onChange={e=>setLocation(e.target.value)} placeholder="City, Area" style={{padding: '12px 14px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--primary-500)', borderRadius: 'var(--radius-md)', color: '#fff'}} />
                        ) : (
                            <div style={{padding: '12px 14px', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-md)', color: 'var(--text-secondary)'}}>
                                {userData?.location || 'Not Provided'}
                            </div>
                        )}
                    </div>

                    <div className="input-group">
                        <label>Member Since</label>
                        <div style={{padding: '12px 14px', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-md)', color: 'var(--text-secondary)'}}>
                            {userData?.createdAt ? 
                                new Date(userData.createdAt.seconds ? userData.createdAt.seconds * 1000 : userData.createdAt).toLocaleDateString() 
                             : 'Today'}
                        </div>
                    </div>
                </div>

                <div style={{marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '10px'}}>
                    <button className="btn-secondary" style={{width: '100%', padding: '16px', textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}} onClick={()=>setActiveView('wishlist')}>
                        <span>❤️ {window.t('wishlist', lang)} & {window.t('orders', lang)}</span> <span>→</span>
                    </button>
                    <button className="btn-secondary" style={{width: '100%', padding: '16px', textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}} onClick={()=>setActiveView('ai')}>
                        <span>🤖 {window.t('help', lang)} ({window.t('ai_help', lang)})</span> <span>→</span>
                    </button>
                    <button className="btn-secondary" style={{width: '100%', padding: '16px', textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}} onClick={()=>setActiveView('coupons')}>
                        <span>🏷️ {window.t('coupons', lang)}</span> <span>→</span>
                    </button>
                    <button className="btn-secondary" style={{width: '100%', padding: '16px', textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}} onClick={()=>setActiveView('privacy')}>
                        <span>🛡️ {window.t('privacy', lang)}</span> <span>→</span>
                    </button>
                </div>

                <div style={{marginTop: '32px', paddingTop: '24px', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'flex-end'}}>
                    <button className="btn-secondary" style={{color: 'var(--rose)', borderColor: 'rgba(244,63,94,0.3)'}} onClick={onLogout}>
                        Sign Out
                    </button>
                </div>
            </div>
        </div>
    );
};

// Expose globally
window.HomePage = HomePage;
window.CartPage = CartPage;
window.AnalyticsPage = AnalyticsPage;
window.ExplorePage = ExplorePage;
window.SuccessModal = SuccessModal;
window.ProfilePage = ProfilePage;
