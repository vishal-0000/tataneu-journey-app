import { useState, useEffect } from "react";
import "./styles.css";

// Optional (safe fallback if Firebase not loaded)
const auth = window.auth || null;
const db = window.db || null;

// Toast system
window.showToast = (message) => {
  const event = new CustomEvent("showToast", { detail: message });
  window.dispatchEvent(event);
};

function App() {
  // ---------------- STATE ----------------
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [toastMsg, setToastMsg] = useState(null);
  const [cart, setCart] = useState([]);
  const [neucoins, setNeucoins] = useState(0);

  // ---------------- AUTH ----------------
  useEffect(() => {
    if (!auth) {
      setLoadingAuth(false);
      return;
    }

    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
      setLoadingAuth(false);
    });

    return unsubscribe;
  }, []);

  // ---------------- TOAST ----------------
  useEffect(() => {
    const handleToast = (e) => {
      setToastMsg(e.detail);
      setTimeout(() => setToastMsg(null), 3000);
    };

    window.addEventListener("showToast", handleToast);
    return () => window.removeEventListener("showToast", handleToast);
  }, []);

  // ---------------- HANDLERS ----------------
  const addToCart = () => {
    const item = {
      id: Date.now(),
      name: "Sample Travel Item",
      price: 999,
    };

    setCart((prev) => [...prev, item]);
    setNeucoins((prev) => prev + 50);
    window.showToast("Item added to cart!");
  };

  const logout = () => {
    if (auth) auth.signOut();
    setUser(null);
    setCart([]);
    setNeucoins(0);
    window.showToast("Logged out");
  };

  // ---------------- UI ----------------
  if (loadingAuth) {
    return (
      <div className="center">
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* HEADER */}
      <header className="header">
        <h1>Neu Journey ✈️</h1>
        <div>
          <span>Coins: {neucoins}</span>
          {user ? (
            <button onClick={logout}>Logout</button>
          ) : (
            <button onClick={() => window.showToast("Login not connected yet")}>
              Login
            </button>
          )}
        </div>
      </header>

      {/* MAIN */}
      <main className="main">
        <h2>Welcome {user ? user.email : "Guest"} 👋</h2>

        <button className="btn" onClick={addToCart}>
          Add Travel Bundle
        </button>

        <h3>Cart Items: {cart.length}</h3>

        <ul>
          {cart.map((item) => (
            <li key={item.id}>
              {item.name} - ₹{item.price}
            </li>
          ))}
        </ul>
      </main>

      {/* TOAST */}
      {toastMsg && <div className="toast">{toastMsg}</div>}
    </div>
  );
}

export default App;