const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const settleCapture = require("./capture_settle").settleCapture;
const fetchProfile = require("./fetch_profile").fetchProfile;
const normalizeSummary = require("./normalize_summary").normalizeSummary;
const publishWindow = require("./publish_window").publishWindow;
const collectLedger = require("./collect_ledger").collectLedger;
const enrichSummary = require("./enrich_summary").enrichSummary;
const resolveIndex = require("./resolve_index").resolveIndex;
const formatSnapshot = require("./format_snapshot").formatSnapshot;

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

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/settleCapture").post(route(settleCapture));
app.route("/fetchProfile").post(route(fetchProfile));
app.route("/normalizeSummary").post(route(normalizeSummary));
app.route("/publishWindow").post(route(publishWindow));
app.route("/collectLedger").post(route(collectLedger));
app.route("/enrichSummary").post(route(enrichSummary));
app.route("/resolveIndex").post(route(resolveIndex));
app.route("/formatSnapshot").post(route(formatSnapshot));

app.listen(3000, "0.0.0.0");
