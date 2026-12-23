const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const manageSubscription = require("./subscription_manage").manageSubscription;
const normalizeReceipt = require("./normalize_receipt").normalizeReceipt;
const reconcileSubscription = require("./reconcile_subscription").reconcileSubscription;
const enrichDelivery = require("./enrich_delivery").enrichDelivery;
const buildBundle = require("./build_bundle").buildBundle;
const verifyDigest = require("./verify_digest").verifyDigest;
const summarizeDigest = require("./summarize_digest").summarizeDigest;
const compactProfile = require("./compact_profile").compactProfile;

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

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/manageSubscription", manageSubscription);
app.post("/normalizeReceipt", normalizeReceipt);
app.post("/reconcileSubscription", reconcileSubscription);
app.post("/enrichDelivery", enrichDelivery);
app.post("/buildBundle", buildBundle);
app.post("/verifyDigest", verifyDigest);
app.post("/summarizeDigest", summarizeDigest);
app.post("/compactProfile", compactProfile);

app.listen(3000, "0.0.0.0");
