import { useNavigate } from "react-router-dom";

function RoleSelectPage() {
  const navigate = useNavigate();

  return (
    <section className="panel role-selector">
      <h2>Select Login Type</h2>
      <p className="muted">Pick your role to continue into the ordering system.</p>
      <div className="role-grid">
        <button className="role-card" type="button" onClick={() => navigate("/customer/login")}>
          <h3>Customer</h3>
          <p className="muted">Enter table code, browse menu, place orders, and track your status.</p>
        </button>
        <button className="role-card" type="button" onClick={() => navigate("/admin/login")}>
          <h3>Admin</h3>
          <p className="muted">View live orders from all tables and update kitchen workflow status.</p>
        </button>
      </div>
    </section>
  );
}

export default RoleSelectPage;
