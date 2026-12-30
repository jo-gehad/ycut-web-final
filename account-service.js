(() => {
  "use strict";

  const POINTS_PER_100_EGP = 10;
  const POINTS_REDEEMED_PER_ORDER = 100;
  const REDEMPTION_RATE = 0.1;
  const apiErrorCodes = {
    invalid_name: "invalidName",
    invalid_email: "invalidEmail",
    invalid_phone: "invalidPhone",
    short_password: "shortPassword",
    long_password: "longPassword",
    duplicate_email: "duplicateEmail",
    credentials: "credentials",
    sign_in_required: "signInRequired",
    invalid_order: "invalidOrder",
    invalid_points: "invalidPoints",
    insufficient_points: "insufficientPoints",
    invalid_totals: "invalidTotals",
    server_config: "serverConfig",
  };
  let currentProfile = null;
  let orderHistory = [];

  function createId() {
    return crypto.randomUUID();
  }

  function serviceError(code, detail = "") {
    const error = new Error(detail || code);
    error.code = apiErrorCodes[code] || code;
    error.detail = detail;
    return error;
  }

  async function api(path, { method = "GET", body } = {}) {
    let response;
    try {
      response = await fetch(path, {
        method,
        credentials: "same-origin",
        headers: body === undefined ? {} : { "content-type": "application/json" },
        body: body === undefined ? undefined : JSON.stringify(body),
      });
    } catch (cause) {
      const error = serviceError("networkError");
      error.cause = cause;
      throw error;
    }
    let data;
    try {
      data = await response.json();
    } catch (cause) {
      const error = serviceError("serverError");
      error.cause = cause;
      throw error;
    }
    if (!response.ok) throw serviceError(data?.code || data?.error || "serverError", data?.message || "");
    return data;
  }

  function setAccountData(data) {
    currentProfile = data?.profile
      ? { ...data.profile, phone: data.profile.phone || "" }
      : null;
    orderHistory = Array.isArray(data?.history) ? data.history : [];
    return currentProfile;
  }

  function calculatePoints(finalTotalUsd, usdToEgpRate) {
    if (!Number.isFinite(finalTotalUsd) || finalTotalUsd < 0
      || !Number.isFinite(usdToEgpRate) || usdToEgpRate <= 0) {
      throw new Error("Order total or exchange rate is invalid.");
    }
    return Math.floor((finalTotalUsd * usdToEgpRate) / 100) * POINTS_PER_100_EGP;
  }

  function quoteOrder(subtotalUsd, pointsBalance, usePoints) {
    if (!Number.isFinite(subtotalUsd) || subtotalUsd < 0 || !Number.isInteger(pointsBalance)) {
      throw new Error("Order subtotal or points balance is invalid.");
    }
    const canRedeem = usePoints && subtotalUsd > 0 && pointsBalance >= POINTS_REDEEMED_PER_ORDER;
    const pointsRedeemed = canRedeem ? POINTS_REDEEMED_PER_ORDER : 0;
    const discountUsd = canRedeem ? Math.round(subtotalUsd * 100 * REDEMPTION_RATE) / 100 : 0;
    return {
      subtotalUsd,
      pointsRedeemed,
      discountUsd,
      finalTotalUsd: Math.max(0, subtotalUsd - discountUsd),
    };
  }

  async function refresh() {
    const data = await api("/api/account");
    setAccountData(data);
    return currentProfile;
  }

  async function authenticate(path, credentials) {
    const data = await api(path, { method: "POST", body: credentials });
    setAccountData(data);
    return currentProfile;
  }

  async function register({ firstName, lastName, email, phone, password }) {
    return authenticate("/api/signup", { firstName, lastName, email, phone, password });
  }

  async function login({ email, password }) {
    return authenticate("/api/login", { email, password });
  }

  async function updateProfile({ firstName, lastName, phone }) {
    const data = await api("/api/profile/update", {
      method: "POST",
      body: { firstName, lastName, phone },
    });
    setAccountData({ ...data, history: orderHistory });
    return currentProfile;
  }

  async function signOut() {
    await api("/api/logout", { method: "POST", body: {} });
    currentProfile = null;
    orderHistory = [];
  }

  async function quoteRemote(items, pointsRedeemed) {
    const data = await api("/api/points/quote", {
      method: "POST",
      body: { items, pointsRedeemed },
    });
    setAccountData({ profile: data.profile, history: orderHistory });
    return { profile: currentProfile, quote: data.quote };
  }

  async function submitOrder(order) {
    const data = await api("/api/points/update", {
      method: "POST",
      body: {
        orderId: order.id,
        items: order.items,
        pointsRedeemed: order.pointsRedeemed,
        contact: order.contact,
      },
    });
    setAccountData({ profile: data.profile, history: [data.order, ...orderHistory.filter((entry) => entry.id !== data.order.id)] });
    return {
      profile: currentProfile,
      order: data.order,
      alreadySubmitted: Boolean(data.alreadySubmitted),
    };
  }

  function getCurrentProfile() {
    return currentProfile;
  }

  function getHistory() {
    return [...orderHistory];
  }

  window.YCutsAccountService = Object.freeze({
    calculatePoints,
    submitOrder,
    createOrderId: createId,
    getCurrentProfile,
    getHistory,
    login,
    quoteOrder,
    quoteRemote,
    refresh,
    register,
    signOut,
    updateProfile,
  });
})();
