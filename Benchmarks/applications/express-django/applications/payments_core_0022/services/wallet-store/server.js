const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const creditWallet = require("./wallet_credit").creditWallet;
const normalizeBundle = require("./normalize_bundle").normalizeBundle;
const resolveBundle = require("./resolve_bundle").resolveBundle;
const resolveDigest = require("./resolve_digest").resolveDigest;
const compactSchedule = require("./compact_schedule").compactSchedule;
const formatPayout = require("./format_payout").formatPayout;
const verifySchedule = require("./verify_schedule").verifySchedule;
const verifyWallet = require("./verify_wallet").verifyWallet;

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req, res, next) => {
  const site = req.get("Sec-Fetch-Site");
  const origin = req.get("Origin");
  const host = req.get("Host");
  const foreign = site ? site === "cross-site" : Boolean(origin) && origin !== `https://${host}` && origin !== `http://${host}`;
  if (foreign && req.method !== "GET" && req.method !== "HEAD") {
    res.status(403).json({ error: "cross-site request refused" });
    return;
  }
  next();
};

const app = express();
app.use(limiter);
app.use(sameSite);
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/creditWallet", route(creditWallet));
app.post("/normalizeBundle", route(normalizeBundle));
app.post("/resolveBundle", route(resolveBundle));
app.post("/resolveDigest", route(resolveDigest));
app.post("/compactSchedule", route(compactSchedule));
app.post("/formatPayout", route(formatPayout));
app.post("/verifySchedule", route(verifySchedule));
app.post("/verifyWallet", route(verifyWallet));

app.listen(3000, "0.0.0.0");
