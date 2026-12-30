(() => {
  "use strict";

  const PHONE_KEY_PREFIX = "ycuts-account-phone-v1:";
  const POINTS_PER_100_EGP = 10;
  const POINTS_REDEEMED_PER_ORDER = 100;
  const REDEMPTION_RATE = 0.1;
  const apiErrorCodes = {
    invalid_name: "invalidName",
    invalid_email: "invalidEmail",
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

  function serviceError(code) {
    const error = new Error(code);
    error.code = apiErrorCodes[code] || code;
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
    if (!response.ok) throw serviceError(data?.error || "serverError");
    return data;
  }

  function readPhone(userId) {
    try {
      return localStorage.getItem(`${PHONE_KEY_PREFIX}${userId}`) || "";
    } catch (error) {
      console.warn("Could not read the saved phone number:", error);
      return "";
    }
  }

  function savePhone(userId, phone) {
    try {
      localStorage.setItem(`${PHONE_KEY_PREFIX}${userId}`, String(phone || "").trim());
    } catch (error) {
      console.warn("Could not save the phone number on this device:", error);
    }
  }

  function setAccountData(data) {
    currentProfile = data?.profile
      ? { ...data.profile, phone: readPhone(data.profile.id) }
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
    const profile = await authenticate("/api/signup", { firstName, lastName, email, password });
    savePhone(profile.id, phone);
    currentProfile.phone = String(phone || "").trim();
    return currentProfile;
  }

  async function login({ email, password }) {
    return authenticate("/api/login", { email, password });
  }

  async function updateProfile({ firstName, lastName, phone }) {
    const data = await api("/api/profile/update", {
      method: "POST",
      body: { firstName, lastName },
    });
    setAccountData({ ...data, history: orderHistory });
    savePhone(currentProfile.id, phone);
    currentProfile.phone = String(phone || "").trim();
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

  async function confirmOrder(order) {
    const data = await api("/api/points/update", {
      method: "POST",
      body: {
        orderId: order.id,
        items: order.items,
        pointsRedeemed: order.pointsRedeemed,
      },
    });
    setAccountData({ profile: data.profile, history: [data.order, ...orderHistory.filter((entry) => entry.id !== data.order.id)] });
    return {
      profile: currentProfile,
      order: data.order,
      alreadyConfirmed: Boolean(data.alreadyConfirmed),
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
    confirmOrder,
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
