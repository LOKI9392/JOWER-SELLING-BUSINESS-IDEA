/* ============================================================
   LAXMI AGRO PRODUCTS — storage layer
   Everything is saved in the browser's localStorage. There is no
   server/database. This is fine for a single-person/family run
   shop testing an admin panel; see README for real hosting notes.
   ============================================================ */

const LS_PRODUCTS = "laxmi_products";
const LS_ORDERS = "laxmi_orders";
const LS_SETTINGS = "laxmi_settings";
const LS_CART = "laxmi_cart";
const LS_ADMIN_PASS = "laxmi_admin_pass";

function initStore() {
  if (!localStorage.getItem(LS_PRODUCTS)) {
    localStorage.setItem(LS_PRODUCTS, JSON.stringify(DEFAULT_PRODUCTS));
  }
  if (!localStorage.getItem(LS_ORDERS)) {
    localStorage.setItem(LS_ORDERS, JSON.stringify([]));
  }
  if (!localStorage.getItem(LS_SETTINGS)) {
    localStorage.setItem(LS_SETTINGS, JSON.stringify(BUSINESS));
  }
  if (!localStorage.getItem(LS_ADMIN_PASS)) {
    localStorage.setItem(LS_ADMIN_PASS, "laxmi123");
  }
}
initStore();

const Store = {
  getProducts() {
    return JSON.parse(localStorage.getItem(LS_PRODUCTS) || "[]");
  },
  saveProducts(list) {
    localStorage.setItem(LS_PRODUCTS, JSON.stringify(list));
  },
  getSettings() {
    return JSON.parse(localStorage.getItem(LS_SETTINGS) || "{}");
  },
  saveSettings(s) {
    localStorage.setItem(LS_SETTINGS, JSON.stringify(s));
  },
  getOrders() {
    return JSON.parse(localStorage.getItem(LS_ORDERS) || "[]");
  },
  saveOrders(list) {
    localStorage.setItem(LS_ORDERS, JSON.stringify(list));
  },
  addOrder(order) {
    const orders = Store.getOrders();
    orders.unshift(order);
    Store.saveOrders(orders);
  },
  getOrder(id) {
    return Store.getOrders().find(o => o.id === id);
  },
  updateOrder(id, patch) {
    const orders = Store.getOrders();
    const idx = orders.findIndex(o => o.id === id);
    if (idx > -1) {
      orders[idx] = { ...orders[idx], ...patch };
      Store.saveOrders(orders);
    }
  },
  getCart() {
    return JSON.parse(localStorage.getItem(LS_CART) || "[]");
  },
  saveCart(cart) {
    localStorage.setItem(LS_CART, JSON.stringify(cart));
  },
  clearCart() {
    localStorage.setItem(LS_CART, JSON.stringify([]));
  },
  checkAdminPass(pass) {
    return localStorage.getItem(LS_ADMIN_PASS) === pass;
  },
  setAdminPass(pass) {
    localStorage.setItem(LS_ADMIN_PASS, pass);
  }
};

function formatINR(n) {
  return "₹" + Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });
}

function makeOrderId() {
  const d = new Date();
  const stamp = d.getFullYear().toString().slice(2) +
    String(d.getMonth() + 1).padStart(2, "0") +
    String(d.getDate()).padStart(2, "0");
  const rand = Math.floor(100 + Math.random() * 900);
  return "LAP" + stamp + rand;
}
