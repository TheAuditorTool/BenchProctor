const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const startCheckout = require("./checkout_session").startCheckout;
const reconcileThreshold = require("./reconcile_threshold").reconcileThreshold;
const validateDigest = require("./validate_digest").validateDigest;
const normalizeCart = require("./normalize_cart").normalizeCart;
const compactSchedule = require("./compact_schedule").compactSchedule;
const enrichPolicy = require("./enrich_policy").enrichPolicy;
const normalizeRecord = require("./normalize_record").normalizeRecord;
const collectRoster = require("./collect_roster").collectRoster;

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/startCheckout", startCheckout);
app.post("/reconcileThreshold", reconcileThreshold);
app.post("/validateDigest", validateDigest);
app.post("/normalizeCart", normalizeCart);
app.post("/compactSchedule", compactSchedule);
app.post("/enrichPolicy/:id", enrichPolicy);
app.post("/normalizeRecord", normalizeRecord);
app.post("/collectRoster", collectRoster);

app.listen(3000, "0.0.0.0");
