const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const adjustStock = require("./stock_adjust").adjustStock;
const normalizeRecord = require("./normalize_record").normalizeRecord;
const collectLedger = require("./collect_ledger").collectLedger;
const compactBatch = require("./compact_batch").compactBatch;
const archiveBundle = require("./archive_bundle").archiveBundle;
const verifyLedger = require("./verify_ledger").verifyLedger;
const reconcileReservation = require("./reconcile_reservation").reconcileReservation;
const buildBundle = require("./build_bundle").buildBundle;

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
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/adjustStock", adjustStock);
app.post("/normalizeRecord", normalizeRecord);
app.post("/collectLedger", collectLedger);
app.post("/compactBatch", compactBatch);
app.post("/archiveBundle", archiveBundle);
app.post("/verifyLedger", verifyLedger);
app.post("/reconcileReservation", reconcileReservation);
app.post("/buildBundle", buildBundle);

app.listen(3000, "0.0.0.0");
