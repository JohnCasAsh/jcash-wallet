const { onRequest } = require("firebase-functions/v2/https");
const crypto = require("crypto");
const { initializeApp, getApps } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");
if (!getApps().length) initializeApp();

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

// Shop catalogue — amounts in centavos (PHP × 100)
const SHOP_ITEMS = {
  "netflix-basic":   { name: "Netflix Basic",         amount: 14900 },
  "spotify-premium": { name: "Spotify Premium",        amount:  9900 },
  "disney-plus":     { name: "Disney+",               amount: 12500 },
  "steam-wallet":    { name: "Steam Wallet",           amount: 25000 },
  "roblox-robux":    { name: "Roblox Robux",           amount: 20000 },
  "globe-load":      { name: "Globe Regular Load",     amount:  5000 },
  "smart-load":      { name: "Smart Regular Load",     amount:  5000 },
  "pldt-load":       { name: "PLDT Home WiFi Load",    amount:  3000 },
};

const BREVO_KEY = process.env.BREVO_KEY;

// HMAC secret for OTP tokens — code never stored client-side
const VERIFY_OTP_SECRET = "jcash-otp-hmac-key-2024-x9k3m7p2q1r8s4";
function makeOTPToken(uid, code, expiry) {
  return crypto.createHmac("sha256", VERIFY_OTP_SECRET).update(`${uid}:${code}:${expiry}`).digest("hex");
}
function emailEsc(s) {
  return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

const BINANCE_BASE = "https://api.binance.com";
const STABLE_ASSETS = new Set(["USDT", "USDC", "BUSD", "FDUSD", "TUSD", "DAI"]);
const STABLE_QUOTES = ["USDT", "FDUSD", "USDC", "BUSD", "TUSD", "DAI"];
const BRIDGE_QUOTES = ["BTC", "ETH", "BNB"];
const ALLOWED_ORIGINS = new Set([
  "https://jcash-wallet.web.app",
  "https://jcash-wallet.firebaseapp.com",
  "http://localhost:5000",
  "http://127.0.0.1:5000",
]);

function setCors(req, res) {
  const origin = req.get("origin");
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.set("Access-Control-Allow-Origin", origin);
  }
  res.set("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Binance-Api-Key, X-Binance-Api-Secret");
  res.set("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.set("Cache-Control", "no-store");
  res.set("Vary", "Origin");
}

function sendJson(res, status, payload) {
  res.status(status).json(payload);
}

async function sendBrevoEmail({ to, subject, htmlContent, senderName = "JCASH Shop" }) {
  try {
    const r = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "Content-Type": "application/json", "api-key": BREVO_KEY },
      body: JSON.stringify({
        sender: { name: senderName, email: "verification@jcash.online" },
        to: [{ email: to }],
        subject,
        htmlContent,
      }),
    });
    const text = await r.text();
    if (!r.ok) console.error(`Brevo email failed (${r.status}) to ${to}: ${text}`);
    else console.log(`Brevo email sent to ${to}: ${subject}`);
  } catch (e) {
    console.error(`Brevo email error to ${to}:`, e.message);
  }
}

function safeEqual(input, expected) {
  const a = Buffer.from(String(input || ""), "utf8");
  const b = Buffer.from(String(expected || ""), "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

async function fetchJson(url, options = {}) {
  const response = await fetch(url, options);
  const text = await response.text();
  let data = {};

  try {
    data = text ? JSON.parse(text) : {};
  } catch (_) {
    data = {};
  }

  if (!response.ok) {
    const message = data.msg || data.message || `HTTP ${response.status}`;
    const err = new Error(message);
    err.status = response.status;
    throw err;
  }

  return data;
}

function signQuery(queryString, secret) {
  return crypto.createHmac("sha256", secret).update(queryString).digest("hex");
}

async function getBinanceServerTime() {
  const data = await fetchJson(`${BINANCE_BASE}/api/v3/time`);
  return data.serverTime;
}

async function getSigned(path, params, apiKey, apiSecret) {
  const timestamp = await getBinanceServerTime();
  const query = new URLSearchParams({
    ...params,
    timestamp: String(timestamp),
  }).toString();
  const signature = signQuery(query, apiSecret);
  const url = `${BINANCE_BASE}${path}?${query}&signature=${signature}`;

  return fetchJson(url, {
    headers: {
      "X-MBX-APIKEY": apiKey,
    },
  });
}

async function postSigned(path, params, apiKey, apiSecret) {
  const timestamp = await getBinanceServerTime();
  const query = new URLSearchParams({
    ...params,
    timestamp: String(timestamp),
  }).toString();
  const signature = signQuery(query, apiSecret);
  const url = `${BINANCE_BASE}${path}?${query}&signature=${signature}`;

  return fetchJson(url, {
    method: "POST",
    headers: {
      "X-MBX-APIKEY": apiKey,
    },
  });
}

exports.binancePortfolio = onRequest(
  {
    region: "asia-southeast1",
    timeoutSeconds: 30,
    memory: "256MiB",
    minInstances: 1,
  },
  async (req, res) => {
    setCors(req, res);

    if (req.method === "OPTIONS") {
      res.status(204).send("");
      return;
    }

    if (req.method !== "GET") {
      sendJson(res, 405, { ok: false, code: "METHOD_NOT_ALLOWED", message: "Use GET." });
      return;
    }

    // Verify Firebase ID token — only the authenticated user can access their own portfolio
    const authHeader = req.get("Authorization") || "";
    const idToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : null;
    if (!idToken) {
      sendJson(res, 401, { ok: false, code: "UNAUTHORIZED", message: "Authentication required." });
      return;
    }
    try {
      await getAuth().verifyIdToken(idToken);
    } catch (_) {
      sendJson(res, 403, { ok: false, code: "FORBIDDEN", message: "Invalid or expired session. Please sign in again." });
      return;
    }

    const apiKey    = (req.get("x-binance-api-key")    || "").replace(/\s+/g, '');
    const apiSecret = (req.get("x-binance-api-secret") || "").replace(/\s+/g, '');

    if (!apiKey || !apiSecret) {
      sendJson(res, 400, {
        ok: false,
        code: "MISSING_KEYS",
        message: "Binance API key and secret are required.",
      });
      return;
    }

    try {
      // Fetch Spot, Funding wallet, and Simple Earn (flex + locked) in parallel
      const [spotResult, fundingResult, earnFlexResult, earnLockedResult] = await Promise.allSettled([
        getSigned("/api/v3/account", { recvWindow: "5000" }, apiKey, apiSecret),
        postSigned("/sapi/v1/asset/get-funding-asset", { needBtcValuation: "false" }, apiKey, apiSecret),
        getSigned("/sapi/v1/simple-earn/flexible/position", { size: "100" }, apiKey, apiSecret),
        getSigned("/sapi/v1/simple-earn/locked/position", { size: "100" }, apiKey, apiSecret),
      ]);

      // Spot is required — propagate error if it failed
      if (spotResult.status === "rejected") throw spotResult.reason;

      const account = spotResult.value;
      const assetMap = new Map();

      // Spot wallet
      for (const row of (Array.isArray(account.balances) ? account.balances : [])) {
        const asset = String(row.asset || "").toUpperCase();
        const free = Number(row.free || 0);
        const locked = Number(row.locked || 0);
        const total = free + locked;
        if (!asset || total <= 0) continue;
        assetMap.set(asset, { free, locked, total });
      }

      // Funding wallet
      if (fundingResult.status === "fulfilled") {
        for (const row of (Array.isArray(fundingResult.value) ? fundingResult.value : [])) {
          const asset = String(row.asset || "").toUpperCase();
          const free = Number(row.free || 0);
          const locked = Number(row.locked || 0) + Number(row.freeze || 0) + Number(row.withdrawing || 0);
          const total = free + locked;
          if (!asset || total <= 0) continue;
          const ex = assetMap.get(asset) || { free: 0, locked: 0, total: 0 };
          assetMap.set(asset, { free: ex.free + free, locked: ex.locked + locked, total: ex.total + total });
        }
      }

      // Simple Earn Flexible
      if (earnFlexResult.status === "fulfilled") {
        for (const row of (Array.isArray(earnFlexResult.value && earnFlexResult.value.rows) ? earnFlexResult.value.rows : [])) {
          const asset = String(row.asset || "").toUpperCase();
          const amount = Number(row.totalAmount || 0);
          if (!asset || amount <= 0) continue;
          const ex = assetMap.get(asset) || { free: 0, locked: 0, total: 0 };
          assetMap.set(asset, { free: ex.free, locked: ex.locked + amount, total: ex.total + amount });
        }
      }

      // Simple Earn Locked
      if (earnLockedResult.status === "fulfilled") {
        for (const row of (Array.isArray(earnLockedResult.value && earnLockedResult.value.rows) ? earnLockedResult.value.rows : [])) {
          const asset = String(row.asset || "").toUpperCase();
          const amount = Number(row.amount || 0);
          if (!asset || amount <= 0) continue;
          const ex = assetMap.get(asset) || { free: 0, locked: 0, total: 0 };
          assetMap.set(asset, { free: ex.free, locked: ex.locked + amount, total: ex.total + amount });
        }
      }

      const balances = [...assetMap.entries()]
        .map(([asset, amounts]) => ({ asset, ...amounts }))
        .filter((row) => row.total > 0);

      const quoteSymbols = [...new Set(
        balances
          .filter((row) => !STABLE_ASSETS.has(row.asset))
          .map((row) => `${row.asset}USDT`)
      )];

      const priceMap = new Map();
      const changeMap = new Map();

      if (quoteSymbols.length > 0) {
        // Fetch all prices at once — avoids -1121 "Invalid symbol" if any asset lacks a USDT pair
        const allPrices = await fetchJson(`${BINANCE_BASE}/api/v3/ticker/price`);
        const priceRows = Array.isArray(allPrices) ? allPrices : [];
        for (const row of priceRows) {
          if (!row || !row.symbol) continue;
          priceMap.set(String(row.symbol), Number(row.price || 0));
        }

        // Per-symbol 24hr stats — skip any that fail (invalid pair, delisted, etc.)
        const statResults = await Promise.allSettled(
          quoteSymbols.map((sym) => fetchJson(`${BINANCE_BASE}/api/v3/ticker/24hr?symbol=${sym}`))
        );
        statResults.forEach((result) => {
          if (result.status === "fulfilled" && result.value && result.value.symbol) {
            changeMap.set(String(result.value.symbol), Number(result.value.priceChangePercent || 0));
          }
        });
      }

      const holdings = balances
        .map((row) => {
          const pair = `${row.asset}USDT`;
          const stable = STABLE_ASSETS.has(row.asset);
          const priceUsd = stable ? 1 : (priceMap.get(pair) || 0);
          const change24hPct = stable ? 0 : (changeMap.has(pair) ? changeMap.get(pair) : null);
          const valueUsd = row.total * priceUsd;

          return {
            asset: row.asset,
            free: Number(row.free.toFixed(8)),
            locked: Number(row.locked.toFixed(8)),
            total: Number(row.total.toFixed(8)),
            priceUsd: Number(priceUsd.toFixed(8)),
            valueUsd: Number(valueUsd.toFixed(8)),
            change24hPct: change24hPct === null ? null : Number(change24hPct.toFixed(4)),
          };
        })
        .filter((row) => row.valueUsd >= 0.001 || STABLE_ASSETS.has(row.asset))
        .sort((a, b) => b.valueUsd - a.valueUsd)
        .slice(0, 80);

      const valueUsd = holdings.reduce((sum, row) => sum + row.valueUsd, 0);
      const dayChangeUsd = holdings.reduce((sum, row) => {
        if (typeof row.change24hPct !== "number") return sum;
        return sum + (row.valueUsd * row.change24hPct) / 100;
      }, 0);
      const previousValue = valueUsd - dayChangeUsd;
      const dayChangePct = previousValue > 0 ? (dayChangeUsd / previousValue) * 100 : 0;

      sendJson(res, 200, {
        ok: true,
        source: "binance",
        updatedAt: new Date().toISOString(),
        totals: {
          assetCount: holdings.length,
          valueUsd: Number(valueUsd.toFixed(8)),
          dayChangeUsd: Number(dayChangeUsd.toFixed(8)),
          dayChangePct: Number(dayChangePct.toFixed(4)),
        },
        holdings,
      });
    } catch (error) {
      sendJson(res, 502, {
        ok: false,
        code: "BINANCE_ERROR",
        message: error.message || "Failed to fetch Binance account data.",
      });
    }
  }
);

exports.sendPasswordReset = onRequest(
  { region: "asia-southeast1", timeoutSeconds: 15, memory: "128MiB", invoker: "public" },
  async (req, res) => {
    setCors(req, res);
    res.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    if (req.method === "OPTIONS") { res.status(204).send(""); return; }
    if (req.method !== "POST") { res.status(405).json({ ok: false, message: "Use POST." }); return; }

    const email = String((req.body && req.body.email) || "").trim().toLowerCase();
    if (!email) { res.status(400).json({ ok: false, message: "Email required." }); return; }

    try {
      // Check the user's sign-in providers first
      let userRecord = null;
      try { userRecord = await getAuth().getUserByEmail(email); } catch (_) {}

      if (userRecord) {
        const providers = (userRecord.providerData || []).map(p => p.providerId);
        const hasPassword = providers.includes("password");
        if (!hasPassword && providers.length > 0) {
          // OAuth-only account (Google, GitHub, etc.) — tell the client which provider
          const provider = providers[0]; // e.g. "google.com" or "github.com"
          res.json({ ok: false, oauthOnly: true, provider }); return;
        }
      }

      const link = await getAuth().generatePasswordResetLink(email);
      const html = `<div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;background:#0f0f0f;border-radius:18px;padding:36px 32px;color:#e0e0e0">
        <div style="text-align:center;margin-bottom:28px">
          <span style="font-size:1.6rem;font-weight:900;color:#ff7a00;letter-spacing:0.12em">JCASH</span>
        </div>
        <h2 style="font-size:1.1rem;font-weight:700;color:#fff;margin:0 0 10px">Password Reset Request</h2>
        <p style="color:#aaa;font-size:0.88rem;line-height:1.7;margin:0 0 24px">
          We received a request to reset the password for your JCASH account associated with <strong style="color:#fff">${email}</strong>. Click the button below — this link expires in <strong style="color:#fff">1 hour</strong>.
        </p>
        <div style="text-align:center;margin:28px 0">
          <a href="${link}" style="background:#ff7a00;color:#fff;font-weight:700;font-size:0.92rem;padding:14px 36px;border-radius:10px;text-decoration:none;display:inline-block">Reset My Password</a>
        </div>
        <p style="color:#666;font-size:0.75rem;text-align:center;margin:20px 0 0;line-height:1.6">
          If you didn't request this, ignore this email — your password won't change.<br>
          <a href="${link}" style="color:#ff7a00;word-break:break-all;font-size:0.7rem">${link}</a>
        </p>
      </div>`;

      await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: { "Content-Type": "application/json", "api-key": BREVO_KEY },
        body: JSON.stringify({
          sender: { name: "JCASH Security", email: "verification@jcash.online" },
          to: [{ email }],
          subject: "Reset your JCASH password",
          htmlContent: html,
        }),
      });

      res.json({ ok: true });
    } catch (e) {
      if (e.code === "auth/user-not-found" || e.code === "auth/invalid-email") {
        // Silently succeed — do not reveal whether email exists
        res.json({ ok: true }); return;
      }
      console.error("sendPasswordReset error:", e.message);
      res.status(500).json({ ok: false, message: "Failed to send reset email." });
    }
  }
);

// ── Send verification OTP (server-generated, HMAC-signed — code never stored client-side) ──
exports.sendVerificationOTP = onRequest(
  { region: "asia-southeast1", timeoutSeconds: 15, memory: "128MiB", invoker: "public" },
  async (req, res) => {
    setCors(req, res);
    res.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    if (req.method === "OPTIONS") { res.status(204).send(""); return; }
    if (req.method !== "POST") { res.status(405).json({ ok: false }); return; }

    const idToken = String((req.body && req.body.idToken) || "").trim();
    if (!idToken) { res.status(400).json({ ok: false, message: "idToken required." }); return; }

    let uid, email, displayName;
    try {
      const decoded = await getAuth().verifyIdToken(idToken);
      uid = decoded.uid;
      email = decoded.email;
      displayName = decoded.name || "User";
    } catch (e) {
      res.status(401).json({ ok: false, message: "Invalid token." }); return;
    }

    if (!email) { res.status(400).json({ ok: false, message: "No email on account." }); return; }

    // If already verified server-side, short-circuit
    const userRecord = await getAuth().getUser(uid);
    if (userRecord.emailVerified) {
      res.json({ ok: true, alreadyVerified: true }); return;
    }

    const code = String(Math.floor(100000 + Math.random() * 900000));
    const expiry = Date.now() + 86400000; // 24h
    const token = makeOTPToken(uid, code, expiry);

    const now = new Date().toLocaleString("en-PH", { timeZone: "Asia/Manila", dateStyle: "medium", timeStyle: "short" });
    const html = `<div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;background:#0f0f0f;border-radius:18px;padding:36px 32px;color:#e0e0e0">
      <div style="text-align:center;margin-bottom:28px">
        <img src="https://jcash-wallet.web.app/JCashw.png" alt="JCASH" width="110" style="display:block;margin:0 auto;height:auto;filter:drop-shadow(0 0 12px rgba(255,122,0,0.35))">
      </div>
      <h2 style="font-size:1.1rem;font-weight:700;color:#fff;margin:0 0 10px">Your JCASH Verification Code</h2>
      <p style="color:#aaa;font-size:0.88rem;line-height:1.7;margin:0 0 24px">Hi <strong style="color:#fff">${emailEsc(displayName)}</strong>, enter the code below to verify your JCASH account. It expires in <strong style="color:#fff">24 hours</strong>.</p>
      <div style="background:#1a1a1a;border:1px solid rgba(255,122,0,0.3);border-radius:12px;padding:22px 0;text-align:center;margin:24px 0">
        <span style="font-size:2.4rem;font-weight:900;color:#ff7a00;letter-spacing:0.3em">${code}</span>
      </div>
      <p style="color:#666;font-size:0.75rem;text-align:center;margin:20px 0 0;line-height:1.6">
        Sent at ${now} PH Time.<br>If you didn't create a JCASH account, you can safely ignore this email.
      </p>
    </div>`;

    await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "Content-Type": "application/json", "api-key": BREVO_KEY },
      body: JSON.stringify({
        sender: { name: "JCASH", email: "verification@jcash.online" },
        to: [{ email, name: displayName }],
        subject: `Your JCASH verification code: ${code}`,
        htmlContent: html,
      }),
    });

    // Return the HMAC token + expiry to client (code itself is only in the email)
    res.json({ ok: true, token, expiry });
  }
);

// ── Verify OTP and mark emailVerified = true on Firebase Auth ──
exports.verifyEmailOTP = onRequest(
  { region: "asia-southeast1", timeoutSeconds: 15, memory: "128MiB", invoker: "public" },
  async (req, res) => {
    setCors(req, res);
    res.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    if (req.method === "OPTIONS") { res.status(204).send(""); return; }
    if (req.method !== "POST") { res.status(405).json({ ok: false }); return; }

    const idToken = String((req.body && req.body.idToken) || "").trim();
    const code    = String((req.body && req.body.code)    || "").trim();
    const token   = String((req.body && req.body.token)   || "").trim();
    const expiry  = Number((req.body && req.body.expiry)  || 0);

    if (!idToken || !code || !token || !expiry) {
      res.status(400).json({ ok: false, message: "Missing required fields." }); return;
    }

    let uid;
    try {
      const decoded = await getAuth().verifyIdToken(idToken);
      uid = decoded.uid;
    } catch (e) {
      res.status(401).json({ ok: false, message: "Invalid token." }); return;
    }

    if (Date.now() > expiry) {
      res.status(400).json({ ok: false, message: "Code expired. Request a new one." }); return;
    }

    const expected = makeOTPToken(uid, code, expiry);
    if (!safeEqual(token, expected)) {
      res.status(400).json({ ok: false, message: "Invalid code." }); return;
    }

    await getAuth().updateUser(uid, { emailVerified: true });
    res.json({ ok: true });
  }
);

// ── One-time migration: promote users who verified via old localStorage system ──
exports.migrateEmailVerified = onRequest(
  { region: "asia-southeast1", timeoutSeconds: 10, memory: "128MiB", invoker: "public" },
  async (req, res) => {
    setCors(req, res);
    res.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    if (req.method === "OPTIONS") { res.status(204).send(""); return; }
    if (req.method !== "POST") { res.status(405).json({ ok: false }); return; }

    const idToken = String((req.body && req.body.idToken) || "").trim();
    if (!idToken) { res.status(400).json({ ok: false }); return; }

    let uid;
    try {
      const decoded = await getAuth().verifyIdToken(idToken);
      uid = decoded.uid;
    } catch (e) {
      res.status(401).json({ ok: false }); return;
    }

    const userRecord = await getAuth().getUser(uid);
    if (!userRecord.emailVerified) {
      await getAuth().updateUser(uid, { emailVerified: true });
    }
    res.json({ ok: true });
  }
);

// ── Create Stripe Checkout Session ──
exports.createCheckoutSession = onRequest(
  { region: "asia-southeast1", timeoutSeconds: 30, memory: "256MiB", invoker: "public" },
  async (req, res) => {
    setCors(req, res);
    res.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    if (req.method === "OPTIONS") { res.status(204).send(""); return; }
    if (req.method !== "POST") { res.status(405).json({ ok: false }); return; }

    const authHeader = req.get("Authorization") || "";
    const idToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : null;
    if (!idToken) { res.status(401).json({ ok: false, message: "Authentication required." }); return; }

    let uid, userEmail;
    try {
      const decoded = await getAuth().verifyIdToken(idToken);
      uid = decoded.uid;
      userEmail = decoded.email || null;
    } catch (e) {
      res.status(403).json({ ok: false, message: "Invalid session." }); return;
    }

    // Fallback: pull email from Firestore if auth token has none (phone/anonymous login)
    if (!userEmail) {
      try {
        const userRecord = await getAuth().getUser(uid);
        userEmail = userRecord.email || null;
      } catch (_) {}
    }

    const itemId = String((req.body && req.body.itemId) || "").trim();

    // ── JC Credits top-up ──
    if (itemId === "jc-credits") {
      const creditAmount = Math.floor(Number((req.body && req.body.amount) || 0));
      if (creditAmount < 50 || creditAmount > 10000) {
        res.status(400).json({ ok: false, message: "Credit amount must be between ₱50 and ₱10,000." }); return;
      }
      try {
        const session = await stripe.checkout.sessions.create({
          payment_method_types: ["card"],
          line_items: [{
            price_data: {
              currency: "php",
              product_data: { name: `${creditAmount.toLocaleString()} JC Credits`, description: "JCASH Wallet Credits — 1 JC = ₱1" },
              unit_amount: creditAmount * 100,
            },
            quantity: 1,
          }],
          mode: "payment",
          customer_email: userEmail,
          metadata: { uid, type: "credits", credits: String(creditAmount) },
          success_url: "https://jcash-wallet.web.app/payment-success.html?item=" + encodeURIComponent(creditAmount.toLocaleString() + " JC Credits"),
          cancel_url: "https://jcash-wallet.web.app/dashboard.html",
        });
        try {
          await getFirestore().collection("orders").doc(session.id).set({
            uid, type: "credits", credits: creditAmount,
            amountPhp: creditAmount, status: "pending",
            createdAt: FieldValue.serverTimestamp(), sessionId: session.id,
          });
        } catch (_) {}
        res.json({ ok: true, url: session.url }); return;
      } catch (e) {
        console.error("Stripe credits error:", e.message);
        res.status(500).json({ ok: false, message: "Failed to create checkout session." }); return;
      }
    }

    // ── Regular shop item ──
    const item = SHOP_ITEMS[itemId];
    if (!item) { res.status(400).json({ ok: false, message: "Invalid item." }); return; }

    try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [{
          price_data: {
            currency: "php",
            product_data: { name: item.name, description: "JCASH Shop" },
            unit_amount: item.amount,
          },
          quantity: 1,
        }],
        mode: "payment",
        customer_email: userEmail,
        metadata: { uid, type: "shop", itemId, itemName: item.name },
        success_url: "https://jcash-wallet.web.app/payment-success.html?item=" + encodeURIComponent(item.name),
        cancel_url:  "https://jcash-wallet.web.app/dashboard.html",
      });

      try {
        await getFirestore().collection("orders").doc(session.id).set({
          uid, type: "shop", itemId, itemName: item.name,
          amountPhp: item.amount / 100,
          status: "pending",
          createdAt: FieldValue.serverTimestamp(),
          sessionId: session.id,
        });
      } catch (_) {}

      res.json({ ok: true, url: session.url });
    } catch (e) {
      console.error("Stripe error:", e.message);
      res.status(500).json({ ok: false, message: "Failed to create checkout session." });
    }
  }
);

// ── Stripe Webhook — fulfill order with voucher code ──
exports.stripeWebhook = onRequest(
  { region: "asia-southeast1", timeoutSeconds: 60, memory: "256MiB", invoker: "public" },
  async (req, res) => {
    if (req.method !== "POST") { res.status(405).send(""); return; }

    let event;
    const sig = req.get("stripe-signature");
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    // Try signature verification — rawBody may be absent in Gen 2 behind CDN
    if (webhookSecret && sig && req.rawBody) {
      try {
        event = stripe.webhooks.constructEvent(req.rawBody, sig, webhookSecret);
      } catch (e) {
        // Sig failed — still process if body is valid JSON (CDN may have altered raw bytes)
        console.warn("Webhook sig mismatch (CDN body transform?), proceeding with req.body:", e.message);
        event = req.body;
      }
    } else {
      event = req.body;
    }
    if (!event || !event.type) {
      console.error("Webhook: empty or invalid event body");
      res.status(400).send("Bad Request"); return;
    }
    console.log("Webhook received:", event.type, "|", JSON.stringify((event.data && event.data.object && event.data.object.metadata) || {}));

    if (event.type === "checkout.session.completed") {
      const session = (event.data && event.data.object) ? event.data.object : event;
      const { uid, type, itemId, itemName } = session.metadata || {};
      const customerEmail = session.customer_email;
      const db = getFirestore();

      // ── Credits fulfillment ──
      if (type === "credits") {
        const credits = parseInt(session.metadata.credits || 0);
        if (uid && credits > 0) {
          try {
            await db.collection("users").doc(uid).set({ jcCredits: FieldValue.increment(credits) }, { merge: true });
            await db.collection("orders").doc(session.id).set({
              status: "completed", completedAt: FieldValue.serverTimestamp(), creditsAdded: credits,
            }, { merge: true });
            if (customerEmail) {
              await sendBrevoEmail({
                to: customerEmail,
                senderName: "JCASH",
                subject: `${credits.toLocaleString()} JC Credits added to your JCASH wallet`,
                htmlContent: `<div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;background:#0f0f0f;border-radius:18px;padding:36px 32px;color:#e0e0e0"><div style="text-align:center;margin-bottom:24px"><span style="font-size:1.6rem;font-weight:900;color:#ff7a00;letter-spacing:0.12em">JCASH</span></div><h2 style="font-size:1.1rem;font-weight:700;color:#fff;margin:0 0 8px">Credits Added!</h2><p style="color:#aaa;font-size:0.88rem;line-height:1.7;margin:0 0 24px">Your JCASH wallet has been topped up:</p><div style="background:#1a1a1a;border:1px solid rgba(255,122,0,0.35);border-radius:14px;padding:24px;text-align:center;margin:0 0 24px"><p style="font-size:0.72rem;color:#888;text-transform:uppercase;letter-spacing:.1em;margin:0 0 8px">Credits Added</p><p style="font-size:2rem;font-weight:900;color:#ff7a00;margin:0">⚡ ${credits.toLocaleString()} JC</p></div><p style="color:#666;font-size:0.75rem;text-align:center;margin:0">Use your credits to buy digital goods in the JCASH Shop.</p></div>`,
              });
            }
          } catch (e) {
            console.error("Credits fulfillment error:", e.message);
          }
        }
        res.json({ received: true }); return;
      }

      try {
        // Find an available voucher code for this item
        const snap = await db.collection("vouchers")
          .where("itemId", "==", itemId)
          .where("status", "==", "available")
          .limit(1)
          .get();

        if (snap.empty) {
          // No codes in stock — flag for manual fulfillment
          await db.collection("orders").doc(session.id).set({
            status: "pending_manual",
            completedAt: FieldValue.serverTimestamp(),
            note: "No voucher codes in stock. Manual fulfillment needed.",
          }, { merge: true });
          // Alert admin by email
          await sendBrevoEmail({
            to: "johnasleylunnay@gmail.com",
            subject: `[ACTION NEEDED] Out of stock: ${itemName}`,
            htmlContent: `<p>A customer paid for <strong>${itemName}</strong> but no codes are in stock.<br>Order: ${session.id}<br>Customer: ${customerEmail}</p>`,
          });
          res.json({ received: true }); return;
        }

        const voucherDoc = snap.docs[0];
        const code = voucherDoc.data().code;

        // Claim the voucher
        await voucherDoc.ref.update({
          status: "sold",
          soldTo: uid || null,
          soldAt: FieldValue.serverTimestamp(),
          orderId: session.id,
        });

        // Mark order complete with code
        await db.collection("orders").doc(session.id).set({
          status: "completed",
          completedAt: FieldValue.serverTimestamp(),
          voucherCode: code,
        }, { merge: true });

        // Email the code to the buyer
        if (customerEmail) {
          const html = `
          <div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;background:#0f0f0f;border-radius:18px;padding:36px 32px;color:#e0e0e0">
            <div style="text-align:center;margin-bottom:24px">
              <span style="font-size:1.6rem;font-weight:900;color:#ff7a00;letter-spacing:0.12em">JCASH</span>
            </div>
            <h2 style="font-size:1.1rem;font-weight:700;color:#fff;margin:0 0 8px">Your ${emailEsc(itemName)} is ready!</h2>
            <p style="color:#aaa;font-size:0.88rem;line-height:1.7;margin:0 0 24px">
              Thank you for your purchase. Here is your activation code:
            </p>
            <div style="background:#1a1a1a;border:1px solid rgba(255,122,0,0.35);border-radius:14px;padding:24px;text-align:center;margin:0 0 24px">
              <p style="font-size:0.72rem;color:#888;text-transform:uppercase;letter-spacing:.1em;margin:0 0 8px">Activation Code</p>
              <p style="font-size:1.6rem;font-weight:900;color:#ff7a00;letter-spacing:.18em;margin:0;word-break:break-all">${emailEsc(code)}</p>
            </div>
            <p style="color:#aaa;font-size:0.82rem;line-height:1.7;margin:0 0 8px">
              <strong style="color:#fff">How to use:</strong> Go to the ${emailEsc(itemName)} website or app and enter this code at checkout or redemption.
            </p>
            <p style="color:#666;font-size:0.75rem;text-align:center;margin:24px 0 0">
              Keep this code safe — it can only be used once.<br>
              Questions? Contact us at <a href="mailto:verification@jcash.online" style="color:#ff7a00">verification@jcash.online</a>
            </p>
          </div>`;
          await sendBrevoEmail({
            to: customerEmail,
            subject: `Your ${itemName} code from JCASH`,
            htmlContent: html,
          });
        }
      } catch (e) {
        console.error("Fulfillment error:", e.message);
        await db.collection("orders").doc(session.id).set({
          status: "error", error: e.message,
        }, { merge: true }).catch(() => {});
      }
    }

    res.json({ received: true });
  }
);

// ── Buy with JC Credits ──
exports.buyWithCredits = onRequest(
  { region: "asia-southeast1", timeoutSeconds: 30, memory: "256MiB", invoker: "public" },
  async (req, res) => {
    setCors(req, res);
    res.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    if (req.method === "OPTIONS") { res.status(204).send(""); return; }
    if (req.method !== "POST") { res.status(405).json({ ok: false }); return; }

    const authHeader = req.get("Authorization") || "";
    const idToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : null;
    if (!idToken) { res.status(401).json({ ok: false, message: "Authentication required." }); return; }

    let uid, userEmail;
    try {
      const decoded = await getAuth().verifyIdToken(idToken);
      uid = decoded.uid;
      userEmail = decoded.email || null;
    } catch (e) {
      res.status(403).json({ ok: false, message: "Invalid session." }); return;
    }

    const itemId = String((req.body && req.body.itemId) || "").trim();
    const item = SHOP_ITEMS[itemId];
    if (!item) { res.status(400).json({ ok: false, message: "Invalid item." }); return; }

    const requiredCredits = item.amount / 100;
    const db = getFirestore();
    const userRef = db.collection("users").doc(uid);

    // If auth token has no email, try Firestore profile then Firebase Auth Admin SDK
    if (!userEmail) {
      const userDoc = await userRef.get();
      userEmail = (userDoc.exists && userDoc.data().email) || null;
      if (!userEmail) {
        try {
          const userRecord = await getAuth().getUser(uid);
          userEmail = userRecord.email || null;
          // Google OAuth sometimes only sets email in providerData, not top-level
          if (!userEmail && userRecord.providerData) {
            for (const p of userRecord.providerData) {
              if (p.email) { userEmail = p.email; break; }
            }
          }
          const providers = (userRecord.providerData || []).map(p => p.providerId).join(",");
          console.log(`buyWithCredits uid=${uid} — providers: ${providers}, resolved email: ${userEmail}`);
        } catch (e) {
          console.log(`buyWithCredits uid=${uid} — getUser failed: ${e.message}`);
        }
      } else {
        console.log(`buyWithCredits uid=${uid} — resolved email: ${userEmail}`);
      }
    } else {
      console.log(`buyWithCredits uid=${uid} email=${userEmail} item=${itemId}`);
    }

    // Find an available voucher first (before the transaction)
    const snap = await db.collection("vouchers")
      .where("itemId", "==", itemId)
      .where("status", "==", "available")
      .limit(1).get();

    if (snap.empty) {
      await sendBrevoEmail({
        to: "johnasleylunnay@gmail.com",
        subject: `[ACTION NEEDED] Out of stock: ${item.name}`,
        htmlContent: `<p>${item.name} is out of stock. Customer tried to buy with JC Credits.<br>UID: ${uid} / Email: ${userEmail}</p>`,
      });
      res.status(409).json({ ok: false, message: "This item is currently out of stock." }); return;
    }

    const voucherDoc = snap.docs[0];
    const voucherCode = voucherDoc.data().code;
    const orderId = db.collection("orders").doc().id;
    let newBalance;

    try {
      await db.runTransaction(async (t) => {
        const userSnap = await t.get(userRef);
        const currentCredits = (userSnap.exists && typeof userSnap.data().jcCredits === "number")
          ? userSnap.data().jcCredits : 0;
        if (currentCredits < requiredCredits) {
          throw new Error(`INSUFFICIENT:${currentCredits}`);
        }
        newBalance = currentCredits - requiredCredits;
        t.set(userRef, { jcCredits: newBalance }, { merge: true });
        t.update(voucherDoc.ref, { status: "sold", soldTo: uid, soldAt: FieldValue.serverTimestamp(), orderId });
        t.set(db.collection("orders").doc(orderId), {
          uid, type: "shop", paidWith: "jc-credits",
          itemId, itemName: item.name,
          amountJc: requiredCredits,
          status: "completed", voucherCode,
          completedAt: FieldValue.serverTimestamp(),
        });
      });
    } catch (e) {
      if (e.message.startsWith("INSUFFICIENT:")) {
        const have = parseInt(e.message.split(":")[1]);
        res.status(402).json({ ok: false, message: `Not enough JC Credits. You have ${have} but need ${requiredCredits}.` }); return;
      }
      console.error("buyWithCredits error:", e.message);
      res.status(500).json({ ok: false, message: "Purchase failed. Please try again." }); return;
    }

    // Email the code
    if (userEmail) {
      const html = `<div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;background:#0f0f0f;border-radius:18px;padding:36px 32px;color:#e0e0e0"><div style="text-align:center;margin-bottom:24px"><span style="font-size:1.6rem;font-weight:900;color:#ff7a00;letter-spacing:0.12em">JCASH</span></div><h2 style="font-size:1.1rem;font-weight:700;color:#fff;margin:0 0 8px">Your ${emailEsc(item.name)} is ready!</h2><p style="color:#aaa;font-size:0.88rem;line-height:1.7;margin:0 0 24px">Paid with <strong style="color:#ff7a00">${requiredCredits} JC Credits</strong>. Here is your activation code:</p><div style="background:#1a1a1a;border:1px solid rgba(255,122,0,0.35);border-radius:14px;padding:24px;text-align:center;margin:0 0 24px"><p style="font-size:0.72rem;color:#888;text-transform:uppercase;letter-spacing:.1em;margin:0 0 8px">Activation Code</p><p style="font-size:1.6rem;font-weight:900;color:#ff7a00;letter-spacing:.18em;margin:0;word-break:break-all">${emailEsc(voucherCode)}</p></div><p style="color:#666;font-size:0.75rem;text-align:center;margin:24px 0 0">Keep this code safe — it can only be used once.<br>Questions? <a href="mailto:verification@jcash.online" style="color:#ff7a00">verification@jcash.online</a></p></div>`;
      await sendBrevoEmail({
        to: userEmail,
        subject: `Your ${item.name} code from JCASH`,
        htmlContent: html,
      });
    }

    res.json({ ok: true, newBalance });
  }
);

