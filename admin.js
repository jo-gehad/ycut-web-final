(() => {
  "use strict";

  const loginView = document.querySelector("#admin-login-view");
  const ordersView = document.querySelector("#admin-orders-view");
  const loginForm = document.querySelector("#admin-login-form");
  const loginMessage = document.querySelector("#admin-login-message");
  const ordersMessage = document.querySelector("#admin-orders-message");
  const orderList = document.querySelector("#admin-order-list");
  const emptyMessage = document.querySelector("#admin-orders-empty");
  const logoutButton = document.querySelector("#admin-logout");
  const loginButton = document.querySelector("#admin-login-submit");
  const refreshButton = document.querySelector("#admin-refresh");

  function makeText(tag, className, value) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    element.textContent = value;
    return element;
  }

  async function api(path, { method = "GET", body } = {}) {
    const response = await fetch(path, {
      method,
      credentials: "same-origin",
      headers: body === undefined ? {} : { "content-type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const data = await response.json();
    if (!response.ok) {
      const messages = {
        admin_config: "ADMIN_PASSWORD is not configured or is shorter than 16 characters.",
        admin_credentials: "The administrator password is incorrect.",
        admin_required: "Your administrator session has expired. Sign in again.",
      };
      const error = new Error(messages[data.code] || data.message || data.error || "Request failed.");
      error.code = data.code;
      throw error;
    }
    return data;
  }

  function showOrdersView() {
    loginView.hidden = true;
    ordersView.hidden = false;
    logoutButton.hidden = false;
  }

  function showLoginView() {
    ordersView.hidden = true;
    loginView.hidden = false;
    logoutButton.hidden = true;
  }

  function formatPrice(cents) {
    return new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(cents / 100);
  }

  function makeOrderCard(order) {
    const card = document.createElement("article");
    card.className = "admin-order-card";
    const heading = document.createElement("div");
    heading.className = "admin-order-card-heading";
    const title = makeText("h2", "", `${order.contact.firstName} ${order.contact.lastName}`.trim() || "Customer");
    const status = makeText("span", `account-order-status is-${order.status}`, order.status);
    heading.append(title, status);
    const details = document.createElement("dl");
    const values = [
      ["Order ID", order.id],
      ["Email", order.contact.email],
      ["Phone", order.contact.phone || "—"],
      ["Items", order.items.map((item) => `${item.name} × ${item.quantity}`).join(", ")],
      ["Total", formatPrice(order.finalTotalUsd * 100)],
      ["Points redeemed", String(order.pointsRedeemed)],
      ["Points earned", String(order.pointsEarned)],
      ["Submitted", new Date(order.createdAt).toLocaleString()],
    ];
    for (const [label, value] of values) {
      details.append(makeText("dt", "", label), makeText("dd", "", value));
    }
    card.append(heading, details);
    if (order.status === "pending") {
      const actions = document.createElement("div");
      actions.className = "admin-order-actions";
      const approve = makeText("button", "button button-primary", "Approve & Grant Points");
      approve.type = "button";
      approve.addEventListener("click", () => updateOrder(order, "approve"));
      const reject = makeText("button", "button button-secondary", "Reject Order");
      reject.type = "button";
      reject.addEventListener("click", () => updateOrder(order, "reject"));
      actions.append(approve, reject);
      card.append(actions);
    }
    return card;
  }

  async function loadOrders() {
    refreshButton.disabled = true;
    ordersMessage.textContent = "";
    try {
      const { orders } = await api("/api/admin/orders");
      showOrdersView();
      orderList.replaceChildren(...orders.map(makeOrderCard));
      emptyMessage.hidden = orders.length > 0;
    } catch (error) {
      ordersMessage.textContent = error.message;
      if (error.code === "admin_required") showLoginView();
    } finally {
      refreshButton.disabled = false;
    }
  }

  async function updateOrder(order, action) {
    const verb = action === "approve" ? "approve this order and grant its points" : "reject this order";
    if (!window.confirm(`Are you sure you want to ${verb}?`)) return;
    ordersMessage.textContent = "";
    try {
      await api(`/api/admin/orders/${action}`, {
        method: "POST",
        body: { userId: order.userId, orderId: order.id },
      });
      await loadOrders();
    } catch (error) {
      ordersMessage.textContent = error.message;
    }
  }

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!loginForm.reportValidity()) return;
    loginButton.disabled = true;
    loginMessage.textContent = "";
    try {
      await api("/api/admin/login", {
        method: "POST",
        body: { password: document.querySelector("#admin-password").value },
      });
      loginForm.reset();
      showOrdersView();
      await loadOrders();
    } catch (error) {
      loginMessage.textContent = error.message;
    } finally {
      loginButton.disabled = false;
    }
  });

  logoutButton.addEventListener("click", async () => {
    try {
      await api("/api/admin/logout", { method: "POST", body: {} });
      showLoginView();
      orderList.replaceChildren();
    } catch (error) {
      ordersMessage.textContent = error.message;
    }
  });

  refreshButton.addEventListener("click", loadOrders);
  loadOrders().then(() => {
    if (!ordersView.hidden) return;
    if (loginView.hidden) showLoginView();
  });
})();
