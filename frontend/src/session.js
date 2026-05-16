/** Full API base URL including `/api` (set in hosting: VITE_API_URL). */
function apiBaseUrl() {
  const raw = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000/api";
  const trimmed = raw.replace(/\/+$/, "");
  return trimmed.endsWith("/api") ? trimmed : `${trimmed}/api`;
}

export const API = apiBaseUrl();

export const getCustomerToken = () => localStorage.getItem("customer_access") || "";
export const getAdminToken = () => localStorage.getItem("admin_access") || "";
export const getActiveRole = () => localStorage.getItem("active_role") || "";

export const clearCustomerSession = () => {
  localStorage.removeItem("customer_access");
};

export const clearAdminSession = () => {
  localStorage.removeItem("admin_access");
};

export const clearAllSessions = () => {
  clearCustomerSession();
  clearAdminSession();
  localStorage.removeItem("active_role");
};

export const activateCustomerSession = (token) => {
  clearAdminSession();
  localStorage.setItem("customer_access", token);
  localStorage.setItem("active_role", "customer");
};

export const activateAdminSession = (token) => {
  clearCustomerSession();
  localStorage.setItem("admin_access", token);
  localStorage.setItem("active_role", "admin");
};
