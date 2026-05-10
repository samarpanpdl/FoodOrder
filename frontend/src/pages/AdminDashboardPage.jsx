import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API, clearAllSessions, getAdminToken } from "../session";

function AdminDashboardPage() {
  const navigate = useNavigate();
  const token = getAdminToken();
  const [orders, setOrders] = useState([]);
  const [autoRefresh, setAutoRefresh] = useState(true);

  useEffect(() => {
    if (!token) {
      navigate("/admin/login");
    }
  }, [token, navigate]);

  const adminApi = axios.create({
    baseURL: API,
    headers: { Authorization: `Bearer ${token}` },
  });

  const fetchOrders = async () => {
    const response = await adminApi.get("/admin/orders/");
    setOrders(response.data);
  };

  useEffect(() => {
    if (!token) return;
    fetchOrders();
  }, [token]);

  useEffect(() => {
    if (!autoRefresh || !token) return;
    const timer = setInterval(fetchOrders, 10000);
    return () => clearInterval(timer);
  }, [autoRefresh, token]);

  const updateStatus = async (id, status) => {
    await adminApi.patch(`/admin/orders/${id}/status/`, { status });
    await fetchOrders();
  };

  const logout = () => {
    clearAllSessions();
    navigate("/");
  };

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Admin Dashboard</h2>
        <div className="form-row">
          <button className="button-secondary" type="button" onClick={fetchOrders}>
            Refresh Now
          </button>
          <button type="button" onClick={logout}>
            Logout
          </button>
        </div>
      </div>
      <div className="split-header">
        <h3 className="section-title">All Orders</h3>
        <label>
          <input type="checkbox" checked={autoRefresh} onChange={(e) => setAutoRefresh(e.target.checked)} />
          Auto refresh every 10s
        </label>
      </div>
      {!orders.length ? <p className="muted">No incoming orders yet.</p> : null}
      {orders.map((order) => (
        <div className="order-box" key={order.id}>
          <p>
            Table {order.table_code} | Order #{order.id}{" "}
            <span className={`status-pill status-${order.status}`}>{order.status}</span>
          </p>
          <p>Ordered at: {new Date(order.created_at).toLocaleString()}</p>
          <p>Bill amount: Rs. {order.total}</p>
          <p>Dishes:</p>
          <ul className="dish-list">
            {order.items.map((item) => (
              <li key={item.id}>
                {item.menu_item_name} x {item.quantity}
              </li>
            ))}
          </ul>
          <select value={order.status} onChange={(e) => updateStatus(order.id, e.target.value)}>
            <option value="new">New</option>
            <option value="preparing">Preparing</option>
            <option value="served">Served</option>
            <option value="paid">Paid</option>
          </select>
        </div>
      ))}
    </section>
  );
}

export default AdminDashboardPage;
