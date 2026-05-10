import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API, clearAllSessions, getCustomerToken } from "../session";

function CustomerHomePage() {
  const navigate = useNavigate();
  const token = getCustomerToken();
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);
  const [myOrders, setMyOrders] = useState([]);
  const [cooldownLeft, setCooldownLeft] = useState(0);
  const [error, setError] = useState("");

  const total = useMemo(
    () => cart.reduce((sum, row) => sum + Number(row.price) * row.quantity, 0),
    [cart],
  );

  useEffect(() => {
    if (!token) {
      navigate("/customer/login");
    }
  }, [token, navigate]);

  const customerApi = axios.create({
    baseURL: API,
    headers: { Authorization: `Bearer ${token}` },
  });

  const fetchMenu = async () => {
    const response = await customerApi.get("/menu/");
    setMenu(response.data);
  };

  const fetchMyOrders = async () => {
    const response = await customerApi.get("/orders/my-current/");
    setMyOrders(response.data);
  };

  useEffect(() => {
    if (!token) return;
    fetchMenu();
    fetchMyOrders();
  }, [token]);

  useEffect(() => {
    if (!myOrders.length) {
      setCooldownLeft(0);
      return;
    }
    const latestCreatedAt = new Date(myOrders[0].created_at).getTime();
    const tick = () => {
      const elapsed = Math.floor((Date.now() - latestCreatedAt) / 1000);
      setCooldownLeft(Math.max(30 - elapsed, 0));
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [myOrders]);

  const addToCart = (item) => {
    const row = cart.find((c) => c.id === item.id);
    if (row) {
      setCart(cart.map((c) => (c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c)));
      return;
    }
    setCart([...cart, { id: item.id, name: item.name, price: item.price, quantity: 1 }]);
  };

  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const placeOrder = async () => {
    if (!cart.length || cooldownLeft > 0) return;
    setError("");
    try {
      await customerApi.post("/orders/", {
        items: cart.map((c) => ({ menu_item_id: c.id, quantity: c.quantity })),
      });
      setCart([]);
      await fetchMyOrders();
    } catch (err) {
      setError(err.response?.data?.detail || "Could not place order.");
    }
  };

  const logout = () => {
    clearAllSessions();
    navigate("/");
  };

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Customer Home</h2>
        <div className="form-row">
          <button className="button-secondary" type="button" onClick={fetchMyOrders}>
            Refresh Orders
          </button>
          <button type="button" onClick={logout}>
            Logout
          </button>
        </div>
      </div>
      {error ? <p className="error">{error}</p> : null}
      <div className="split-header">
        <h3 className="section-title">Menu</h3>
        <div className="summary-box">
          <strong>Cart Total:</strong> Rs. {total.toFixed(2)}
        </div>
      </div>
      <div className="menu-grid">
        {menu.map((item) => (
          <div className="menu-item" key={item.id}>
            <strong>{item.name}</strong>
            <p>{item.description || "No description"}</p>
            <p>Rs. {item.price}</p>
            <button type="button" onClick={() => addToCart(item)}>
              Add
            </button>
          </div>
        ))}
      </div>

      <h3 className="section-title">Cart</h3>
      {!cart.length ? <p className="muted">Your cart is empty. Add dishes from the menu.</p> : null}
      <ul className="cart-list">
        {cart.map((c) => (
          <li key={c.id}>
            {c.name} x {c.quantity} (Rs. {(Number(c.price) * c.quantity).toFixed(2)})
            <button className="button-secondary" type="button" onClick={() => updateQuantity(c.id, -1)}>
              -
            </button>
            <button className="button-secondary" type="button" onClick={() => updateQuantity(c.id, 1)}>
              +
            </button>
          </li>
        ))}
      </ul>
      {cooldownLeft > 0 ? <p className="info">Please wait {cooldownLeft}s before placing next order.</p> : null}
      <button type="button" onClick={placeOrder} disabled={cooldownLeft > 0 || !cart.length}>
        Place Order
      </button>

      <h3 className="section-title">My Orders</h3>
      {!myOrders.length ? <p className="muted">No orders yet.</p> : null}
      {myOrders.map((order) => (
        <div className="order-box" key={order.id}>
          <p>
            Order #{order.id} <span className={`status-pill status-${order.status}`}>{order.status}</span>
          </p>
          <p>Time: {new Date(order.created_at).toLocaleString()}</p>
          <p>Rs. {order.total}</p>
        </div>
      ))}
    </section>
  );
}

export default CustomerHomePage;
