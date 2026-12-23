const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const buildChangelog = require("./changelog_build").buildChangelog;
const fetchReceipt = require("./fetch_receipt").fetchReceipt;
const pruneRecord = require("./prune_record").pruneRecord;
const pruneHeader = require("./prune_header").pruneHeader;
const normalizePolicy = require("./normalize_policy").normalizePolicy;
const enrichCanary = require("./enrich_canary").enrichCanary;
const normalizeSnapshot = require("./normalize_snapshot").normalizeSnapshot;
const formatRelease = require("./format_release").formatRelease;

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
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/buildChangelog").post(buildChangelog);
app.route("/fetchReceipt").post(fetchReceipt);
app.route("/pruneRecord").post(pruneRecord);
app.route("/pruneHeader").post(pruneHeader);
app.route("/normalizePolicy").post(normalizePolicy);
app.route("/enrichCanary").post(enrichCanary);
app.route("/normalizeSnapshot").post(normalizeSnapshot);
app.route("/formatRelease").post(formatRelease);

app.listen(3000, "0.0.0.0");
