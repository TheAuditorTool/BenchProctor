const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const openDispute = require("./dispute_open").openDispute;
const rotateHeader = require("./rotate_header").rotateHeader;
const formatProfile = require("./format_profile").formatProfile;
const loadManifest = require("./load_manifest").loadManifest;
const enrichWallet = require("./enrich_wallet").enrichWallet;
const enrichThreshold = require("./enrich_threshold").enrichThreshold;
const resolveReceipt = require("./resolve_receipt").resolveReceipt;
const rotateThreshold = require("./rotate_threshold").rotateThreshold;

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
app.post("/openDispute", openDispute);
app.post("/rotateHeader", rotateHeader);
app.post("/formatProfile", formatProfile);
app.post("/loadManifest", loadManifest);
app.post("/enrichWallet", enrichWallet);
app.post("/enrichThreshold", enrichThreshold);
app.post("/resolveReceipt", resolveReceipt);
app.post("/rotateThreshold", rotateThreshold);

app.listen(3000, "0.0.0.0");
