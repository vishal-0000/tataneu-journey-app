// ===== COMPONENTS.JSX — Shared UI Components & Pages =====

const { useState, useEffect, useMemo } = React;
const auth = window.auth;
const db = window.db;

// ===== NAVBAR =====
const NavBar = ({ user, cartCount, neucoins, currentPage, onNavigate, onToggleMenu, onLogout, lang, setLang }) => {
    return (
        <nav className="navbar">
            <div className="nav-container">
                <div className="nav-brand" onClick={() => onNavigate('home')}>
                    <div className="brand-icon">
                        <svg viewBox="0 0 28 28" fill="none">
                            <circle cx="14" cy="14" r="14" fill="url(#brandGrad)"/>
                            <path d="M8 14L12 18L20 10" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                            <defs>
                                <linearGradient id="brandGrad" x1="0" y1="0" x2="28" y2="28">
                                    <stop stopColor="#5B2FBA"/>
                                    <stop offset="1" stopColor="#8B5CF6"/>
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                    <span className="brand-text">Neu Journey</span>
                </div>

                <div className="nav-links">
                    <button className={`nav-link ${currentPage==='home'?'active':''}`} onClick={() => onNavigate('home')}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
                        <span className="link-text">{window.t('explore', lang)}</span>
                    </button>
                    <button className={`nav-link ${currentPage==='cart'?'active':''}`} onClick={() => onNavigate('cart')}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>
                        <span className="link-text">{window.t('cart', lang)}</span>
                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                    </button>
                    <button className={`nav-link ${currentPage==='analytics'?'active':''}`} onClick={() => onNavigate('analytics')}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
                        <span className="link-text">Dashboard</span>
                    </button>
                </div>

                <div className="nav-right">
                    <select value={lang} onChange={e=>setLang(e.target.value)} style={{background:'rgba(255,255,255,0.05)', color:'#fff', border:'none', borderRadius:'5px', padding:'3px', cursor:'pointer', marginRight:'8px'}}>
                        <option value="en">English</option>
                        <option value="hi">हिंदी</option>
                        <option value="te">తెలుగు</option>
                    </select>
                    
                    <div className="nav-coins">
                        <span className="coins-icon">🪙</span>
                        <span className="coins-val">{neucoins.toLocaleString()}</span>
                        <span className="coins-label">NeuCoins</span>
                    </div>
                    
                    {user ? (
                        <div className="nav-profile" title="View Profile" onClick={() => onNavigate('profile')}>
                            {user.email.charAt(0).toUpperCase()}
                        </div>
                    ) : (
                        <button className="btn-nav-auth" onClick={() => onNavigate('auth')}>{window.t('login', lang)}</button>
                    )}

                    <button className="hamburger" onClick={onToggleMenu}>
                        <span></span><span></span><span></span>
                    </button>
                </div>
            </div>
        </nav>
    );
};

// ===== MOBILE MENU =====
const MobileMenu = ({ user, currentPage, onNavigate, onClose, onLogout, lang, setLang }) => {
    return (
        <>
            <div className="mobile-overlay" onClick={onClose}></div>
            <div className="mobile-menu">
                <div className="mobile-menu-header">
                    <div className="brand-text">Menu</div>
                    <button className="mobile-close" onClick={onClose}>✕</button>
                </div>

                {user && (
                    <div className="mobile-user-info" onClick={() => { onNavigate('profile'); onClose(); }} style={{cursor:'pointer'}}>
                        <div className="mobile-user-avatar">{user.email.charAt(0).toUpperCase()}</div>
                        <div>
                            <div className="mobile-user-name">{window.t('welcome', lang)}!</div>
                            <div className="mobile-user-email">{window.t('profile', lang)}</div>
                        </div>
                    </div>
                )}

                <div style={{marginBottom:'16px'}}>
                    <select value={lang} onChange={e=>setLang(e.target.value)} style={{width:'100%', padding:'10px', background:'rgba(255,255,255,0.05)', color:'#fff', border:'1px solid var(--border-subtle)', borderRadius:'var(--radius-md)', outline:'none'}}>
                        <option value="en">English (EN)</option>
                        <option value="hi">हिंदी (HI)</option>
                        <option value="te">తెలుగు (TE)</option>
                    </select>
                </div>

                <div className="mobile-nav-links">
                    <button className={`mobile-nav-link ${currentPage==='home'?'active':''}`} onClick={() => { onNavigate('home'); onClose(); }}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
                        {window.t('explore', lang)}
                    </button>
                    <button className={`mobile-nav-link ${currentPage==='cart'?'active':''}`} onClick={() => { onNavigate('cart'); onClose(); }}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>
                        {window.t('cart', lang)}
                    </button>
                    <button className={`mobile-nav-link ${currentPage==='analytics'?'active':''}`} onClick={() => { onNavigate('analytics'); onClose(); }}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
                        Dashboard
                    </button>
                    <button className={`mobile-nav-link ${currentPage==='profile'?'active':''}`} onClick={() => { onNavigate('profile'); onClose(); }}>
                        <span>⚙️</span> {window.t('settings', lang)}
                    </button>
                </div>

                <div className="mobile-user-section">
                    {user ? (
                        <button className="btn-mobile-auth btn-mobile-logout" onClick={() => { onLogout(); onClose(); }}>Log Out</button>
                    ) : (
                        <button className="btn-mobile-auth btn-mobile-login" onClick={() => { onNavigate('auth'); onClose(); }}>{window.t('login', lang)}</button>
                    )}
                </div>
            </div>
        </>
    );
};

// ===== AUTH PAGE =====
const AuthPage = ({ onAuthSuccess }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    
    // New Signup Fields
    const [name, setName] = useState('');
    const [mobile, setMobile] = useState('');
    const [location, setLocation] = useState('');
    
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleGetLocation = (e) => {
        e.preventDefault();
        if (navigator.geolocation) {
            window.showToast('Requesting GPS permission...');
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const lat = position.coords.latitude;
                    const lon = position.coords.longitude;
                    try {
                        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
                        const mapData = await res.json();
                        const addr = mapData.address || {};
                        const place = addr.city || addr.town || addr.village || addr.suburb || `${lat.toFixed(2)}, ${lon.toFixed(2)}`;
                        setLocation(`${place}, ${addr.state || ''}`.trim().replace(/(^,)|(,$)/g, ''));
                        window.showToast('Location identified: ' + place);
                    } catch(err) {
                        setLocation(`${lat.toFixed(4)}, ${lon.toFixed(4)}`);
                        window.showToast('Location captured via coordinates!');
                    }
                },
                (err) => {
                    window.showToast('GPS permission denied or failed.');
                }
            );
        } else {
             window.showToast('Browser does not support Geolocation.');
        }
    };

    const handleGoogleAuth = async () => {
        setError(null);
        setLoading(true);
        try {
            const provider = new firebase.auth.GoogleAuthProvider();
            const result = await auth.signInWithPopup(provider);
            
            // Check if user is new and write to DB without blocking
            db.collection('users').doc(result.user.uid).get().then(doc => {
                if (!doc.exists) {
                    db.collection('users').doc(result.user.uid).set({
                        email: result.user.email,
                        name: result.user.displayName || '',
                        mobile: '',
                        location: '',
                        cart: [],
                        neucoins: 100,
                        createdAt: new Date()
                    });
                }
            }).catch(err => console.log("DB sync warning:", err));
            
            if (onAuthSuccess) onAuthSuccess();
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            if (isLogin) {
                await auth.signInWithEmailAndPassword(email, password);
            } else {
                const cred = await auth.createUserWithEmailAndPassword(email, password);
                
                // Save additional data to Firestore without awaiting to prevent hang
                db.collection('users').doc(cred.user.uid).set({
                    email: email,
                    name: name || '',
                    mobile: mobile || '',
                    location: location || '',
                    cart: [],
                    neucoins: 100, // Welcome bonus
                    createdAt: new Date()
                }).catch(fsErr => console.error("Firestore write failed:", fsErr));
                
                cred.user.updateProfile({ displayName: name }).catch(e => console.error(e));
            }
            if (onAuthSuccess) onAuthSuccess(); // Route back on success
        } catch (err) {
            console.error("Auth Error:", err);
            setError(err.message || 'Authentication issue occurred.');
            setLoading(false); // Manually set if exception
        }
    };
    
    useEffect(() => {
        window._isMounted_AuthPage = true;
        return () => { window._isMounted_AuthPage = false; }
    }, []);

    return (
        <div className="auth-page">
            <div className="auth-shapes">
                <div className="shape s1"></div>
                <div className="shape s2"></div>
            </div>
            
            <div className="auth-card">
                <h1>{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
                <p className="auth-sub">Access your unified super app experience</p>

                {error && <div className="auth-error">{error}</div>}

                <form className="auth-form" onSubmit={handleSubmit}>
                    {!isLogin && (
                        <>
                            <div className="input-group">
                                <label>Full Name</label>
                                <input type="text" value={name} onChange={e=>setName(e.target.value)} required placeholder="John Doe"/>
                            </div>
                            <div className="input-group">
                                <label>Mobile Number</label>
                                <input type="tel" value={mobile} onChange={e=>setMobile(e.target.value)} required placeholder="+91 98765 43210"/>
                            </div>
                            <div className="input-group">
                                <label>Delivery Location</label>
                                <div style={{display:'flex', gap:'8px'}}>
                                    <input type="text" value={location} onChange={e=>setLocation(e.target.value)} required placeholder="Type area or GPS" style={{flex:1}}/>
                                    <button onClick={handleGetLocation} style={{padding: '0 12px', background: 'rgba(124,58,237,0.15)', border: '1px solid var(--primary-500)', color: 'var(--primary-300)', borderRadius: 'var(--radius-md)'}} title="Get GPS Location">📍 GPS</button>
                                </div>
                            </div>
                        </>
                    )}
                    
                    <div className="input-group">
                        <label>Email Address</label>
                        <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="name@example.com"/>
                    </div>
                    <div className="input-group">
                        <label>Password</label>
                        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="Minimum 6 characters"/>
                    </div>
                    
                    <button type="submit" className="btn-auth" disabled={loading}>
                        {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Sign Up')}
                    </button>
                </form>

                <div className="auth-divider">
                    <span>Or continue with</span>
                </div>

                <button className="btn-auth" style={{background: '#fff', color: '#333', marginTop: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'}} onClick={handleGoogleAuth} disabled={loading}>
                    <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" style={{width: '18px'}} />
                    Google
                </button>

                <div className="auth-switch">
                    {isLogin ? (
                        <>New to Neu Journey? <button onClick={() => setIsLogin(false)}>Sign Up</button></>
                    ) : (
                        <>Already have an account? <button onClick={() => setIsLogin(true)}>Sign In</button></>
                    )}
                </div>
            </div>
        </div>
    );
};

// ===== PRODUCT CARD COMPONENT =====
const ProductCard = ({ item, isAdded, onToggle, onExplore, isWishlisted, onWishlist, lang }) => {
    // Dynamic styles based on category
    const getCatStyles = (cat) => {
        const lower = cat.toLowerCase();
        if(lower==='flights') return 'flights';
        if(lower==='hotel') return 'hotels';
        if(lower==='fashion' || lower==='electronics') return 'shopping';
        if(lower==='food') return 'food';
        return 'essentials';
    };

    const catClass = getCatStyles(item.category || item.airline ? 'flights' : (item.stars ? 'hotel' : ''));
    const isFlight = !!item.airline;
    
    const displayPrice = isFlight ? item.price : (item.price);
    const title = window.tName(item.name, lang) || `${window.tName(item.fromCity, lang)} ➔ ${window.tName(item.toCity, lang)}`;
    const subtitle = window.tName(item.brand || item.restaurant || item.location || item.airline, lang);

    return (
        <div className="card">
            <div className="card-tag className={catClass}">
                {window.t(item.category || (isFlight ? 'Flights' : (item.stars ? 'Hotels' : 'Essentials')), lang)}
            </div>
            
            <div className="card-img-wrap" onClick={() => onExplore(item)} style={{cursor:'pointer'}}>
                <img src={item.image} alt={title} className="card-img" 
                     onError={(e) => {e.target.style.display='none'}}/>
            </div>
            
            <div className="card-body">
                <div className="card-title">{title}</div>
                <div className="card-subtitle">{subtitle}</div>
                
                {item.rating && (
                    <div className="card-rating">★ {item.rating} {item.reviews?`(${item.reviews})`:''}</div>
                )}
                
                <div className="card-row" style={{marginTop:'8px'}}>
                    <div>
                        <span className="card-price">₹{displayPrice.toLocaleString()}</span>
                        {item.originalPrice && (
                            <span className="card-original-price">₹{item.originalPrice}</span>
                        )}
                    </div>
                    {item.discount && <span className="card-discount">{item.discount}% OFF</span>}
                </div>
                
                <div className="card-row" style={{marginTop:'6px'}}>
                    <div className="card-neucoins">🪙 +₹{item.neucoins}</div>
                    {isFlight && <div className="card-info">{item.duration} • {item.stops}</div>}
                </div>

                {item.coupon && (
                    <div className="card-coupon">
                        <div style={{display:'flex', flexDirection:'column'}}>
                            <span className="coupon-code">{item.coupon}</span>
                            <span className="coupon-desc">{COUPONS[item.coupon]?.desc || 'Extra discount'}</span>
                        </div>
                        <button className="btn-copy" onClick={() => {navigator.clipboard.writeText(item.coupon); window.showToast('Coupon copied!');}}>Copy</button>
                    </div>
                )}

                <div className="card-actions" style={{gap: '8px'}}>
                    <button className="btn-card btn-card-secondary" style={{padding:'0 10px', minWidth:'40px'}} onClick={() => onWishlist(item)}>
                        {isWishlisted ? '❤️' : '🤍'}
                    </button>
                    <button className="btn-card btn-card-secondary" style={{flex:1}} onClick={() => onExplore(item)}>
                        Details
                    </button>
                    <button 
                        className={`btn-card btn-card-primary ${isAdded ? 'added' : ''}`}
                        style={{flex:1}}
                        onClick={() => onToggle(item)}
                    >
                        {isAdded ? '✓ Added' : '+ Add'}
                    </button>
                </div>
            </div>
        </div>
    );
};

// Make components available globally
window.NavBar = NavBar;
window.MobileMenu = MobileMenu;
window.AuthPage = AuthPage;
window.ProductCard = ProductCard;
