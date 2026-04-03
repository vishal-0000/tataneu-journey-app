// ===== APP.JSX — React Application Entry & Shared State =====
const { useState, useEffect, useMemo } = React;
const auth = window.auth;
const db = window.db;

// Global Toast System via Custom Event
window.showToast = (message) => {
    const event = new CustomEvent('showToast', { detail: message });
    window.dispatchEvent(event);
};

// Main App Component Shell
const App = () => {
    // --- State ---
    const [user, setUser] = useState(null);
    const [userData, setUserData] = useState(null); // Extended user details
    const [loadingAuth, setLoadingAuth] = useState(true);
    const [lang, setLang] = useState('en'); // Language state
    const [currentPage, setCurrentPage] = useState('home'); // home, auth, cart, analytics, explore, profile
    const [activeTab, setActiveTab] = useState('all'); // all, flights, hotels, shopping, food, essentials
    const [cart, setCart] = useState([]);
    const [wishlist, setWishlist] = useState([]);
    const [neucoins, setNeucoins] = useState(0);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [exploreItem, setExploreItem] = useState(null);
    const [toastMsg, setToastMsg] = useState(null);
    
    // Search states
    const [searchQuery, setSearchQuery] = useState('');
    const [searchLocation, setSearchLocation] = useState('');

    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [modalData, setModalData] = useState({ title: '', itemsAdded: 0, coinsEarned: 0 });

    // --- Effects ---
    // Auth Listener
    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged(user => {
            setUser(user);
            if (user) {
                // Load user data
                db.collection('users').doc(user.uid).get().then(doc => {
                    if (doc.exists) {
                        const data = doc.data();
                        setUserData(data);
                        if (data.cart) setCart(data.cart);
                        if (data.wishlist) setWishlist(data.wishlist);
                        if (data.neucoins) setNeucoins(data.neucoins);
                    } else {
                        // Very new users created by Google Login might not have data immediately synced yet, we check
                        const defaultData = { cart: [], wishlist: [], neucoins: 100, createdAt: new Date(), name: user.displayName||'', email: user.email||'' };
                        db.collection('users').doc(user.uid).set(defaultData);
                        setUserData(defaultData);
                        setNeucoins(100);
                        window.showToast('Welcome bonus: 100 NeuCoins added!');
                    }
                });
                if (currentPage === 'auth') setCurrentPage('home');
            } else {
                // clear data if logged out, or load from localstorage if we want guest mode
                loadGuestData();
            }
            setLoadingAuth(false);
        });
        return unsubscribe;
    }, []);

    // Toast Listener
    useEffect(() => {
        const handleToast = (e) => {
            setToastMsg(e.detail);
            setTimeout(() => setToastMsg(null), 3000);
        };
        window.addEventListener('showToast', handleToast);
        return () => window.removeEventListener('showToast', handleToast);
    }, []);

    // Persist Guest/Cart Data (fallback)
    const loadGuestData = () => {
        try {
            const savedCart = localStorage.getItem('guestCart');
            const savedCoins = localStorage.getItem('guestCoins');
            if (savedCart) setCart(JSON.parse(savedCart));
            if (savedCoins) setNeucoins(JSON.parse(savedCoins));
        } catch(e){}
    }

    const saveUserData = (newCart, newCoins, newWishlist) => {
        if (user) {
            db.collection('users').doc(user.uid).update({
                cart: newCart !== undefined ? newCart : cart,
                wishlist: newWishlist !== undefined ? newWishlist : wishlist,
                neucoins: newCoins !== undefined ? newCoins : neucoins
            });
        } else {
            if (newCart !== undefined) localStorage.setItem('guestCart', JSON.stringify(newCart));
            if (newWishlist !== undefined) localStorage.setItem('guestWishlist', JSON.stringify(newWishlist));
            if (newCoins !== undefined) localStorage.setItem('guestCoins', JSON.stringify(newCoins));
        }
    }

    // --- Handlers ---
    const navigateTo = (page, params = null) => {
        setCurrentPage(page);
        setIsMobileMenuOpen(false);
        if (page === 'explore' && params) {
            setExploreItem(params);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleLogout = () => {
        auth.signOut();
        setCart([]);
        setNeucoins(0);
        localStorage.removeItem('guestCart');
        localStorage.removeItem('guestCoins');
        window.showToast('Logged out successfully');
        setIsMobileMenuOpen(false);
         navigateTo('home');
    }

    const toggleCart = (item) => {
        setCart(prev => {
            const exists = prev.find(i => i.id === item.id);
            let newCart;
            if (exists) {
                newCart = prev.filter(i => i.id !== item.id);
                window.showToast('Removed from cart');
            } else {
                newCart = [...prev, item];
                window.showToast('Added to cart');
            }
            saveUserData(newCart, undefined, undefined);
            return newCart;
        });
    };

    const toggleWishlist = (item) => {
        setWishlist(prev => {
            const exists = prev.find(i => i.id === item.id);
            let newWishlist;
            if (exists) {
                newWishlist = prev.filter(i => i.id !== item.id);
                window.showToast('Removed from Wishlist');
            } else {
                newWishlist = [...prev, item];
                window.showToast('Saved to Wishlist ❤️');
            }
            saveUserData(undefined, undefined, newWishlist);
            return newWishlist;
        });
    };

    const addBundleToCart = (items) => {
        const currentIds = cart.map(i => i.id);
        const newItems = items.filter(i => !currentIds.includes(i.id));
        
        if (newItems.length > 0) {
            const newCart = [...cart, ...newItems];
            setCart(newCart);
            saveUserData(newCart, undefined);
            
            const earned = newItems.reduce((sum, item) => sum + (item.neucoins || 0), 0);
            setModalData({ title: 'Journey Added!', itemsAdded: newItems.length, coinsEarned: earned });
            setShowSuccessModal(true);
        } else {
            window.showToast('All items are already in your cart');
        }
    }

    const handleCheckout = (totalAmount, earned, redeemed) => {
        const order = {
            id: 'ORD' + Date.now(),
            date: new Date().toISOString(),
            total: totalAmount,
            earned: earned,
            items: [...cart]
        };

        setCart([]);
        const newCoins = (neucoins - redeemed) + earned;
        setNeucoins(newCoins);
        
        if (user) {
            const currentOrders = userData?.orders || [];
            const newOrders = [order, ...currentOrders];
            setUserData(prev => ({...prev, orders: newOrders, cart: [], neucoins: newCoins}));
            db.collection('users').doc(user.uid).update({
                cart: [],
                neucoins: newCoins,
                orders: newOrders
            });
        } else {
            saveUserData([], newCoins);
        }
        
        setModalData({ title: 'Order Successful! 🎉', itemsAdded: 0, coinsEarned: earned, checkout: true });
        setShowSuccessModal(true);
    }


    if (loadingAuth) return <div className="auth-page"><div className="auth-card">Loading...</div></div>;

    if (currentPage === 'auth') return <AuthPage onAuthSuccess={() => navigateTo('home')} />;

    return (
        <div className="app-container">
            <NavBar 
                user={user} 
                cartCount={cart.length} 
                neucoins={neucoins} 
                currentPage={currentPage}
                onNavigate={navigateTo}
                onToggleMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                onLogout={handleLogout}
                lang={lang}
                setLang={setLang}
            />

            {isMobileMenuOpen && (
                <MobileMenu 
                    user={user}
                    currentPage={currentPage}
                    onNavigate={navigateTo}
                    onClose={() => setIsMobileMenuOpen(false)}
                    onLogout={handleLogout}
                    lang={lang}
                    setLang={setLang}
                />
            )}

            <main className="main">
                {currentPage === 'home' && (
                    <HomePage 
                        activeTab={activeTab} 
                        setActiveTab={setActiveTab}
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                        searchLocation={searchLocation}
                        setSearchLocation={setSearchLocation}
                        cart={cart}
                        toggleCart={toggleCart}
                        wishlist={wishlist}
                        toggleWishlist={toggleWishlist}
                        onNavigate={navigateTo}
                        addBundleToCart={addBundleToCart}
                        lang={lang}
                    />
                )}
                
                {currentPage === 'explore' && exploreItem && (
                    <ExplorePage 
                        item={exploreItem} 
                        onBack={() => navigateTo('home')}
                        cart={cart}
                        toggleCart={toggleCart}
                        wishlist={wishlist}
                        toggleWishlist={toggleWishlist}
                        lang={lang}
                    />
                )}

                {currentPage === 'cart' && (
                    <CartPage 
                        cart={cart} 
                        toggleCart={toggleCart} 
                        neucoins={neucoins}
                        onCheckout={handleCheckout}
                        onNavigate={navigateTo}
                        lang={lang}
                    />
                )}

                {currentPage === 'analytics' && (
                    <AnalyticsPage lang={lang} />
                )}

                {currentPage === 'profile' && (
                    <ProfilePage user={user} userData={userData} setUserData={setUserData} onLogout={handleLogout} lang={lang} wishlist={wishlist} />
                )}
            </main>

            {/* Global AI Floating Widget */}
            <window.GlobalChatbot user={user} userData={userData} setUserData={setUserData} lang={lang} />

            {/* Global Modals/Toasts */}
            {toastMsg && (
                <div className="toast">
                    {toastMsg}
                </div>
            )}

            {showSuccessModal && (
                <SuccessModal 
                    data={modalData} 
                    onClose={() => {
                        setShowSuccessModal(false);
                        if (modalData.checkout) navigateTo('home');
                    }} 
                />
            )}
        </div>
    );
};

// Render the App
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
