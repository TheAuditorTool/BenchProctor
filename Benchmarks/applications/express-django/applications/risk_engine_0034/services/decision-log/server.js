const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const recordDecision = require("./decision_record").recordDecision;
const rotateSchedule = require("./rotate_schedule").rotateSchedule;
const formatDecision = require("./format_decision").formatDecision;
const formatDigest = require("./format_digest").formatDigest;
const enrichIndex = require("./enrich_index").enrichIndex;
const publishLedger = require("./publish_ledger").publishLedger;
const summarizeCheckpoint = require("./summarize_checkpoint").summarizeCheckpoint;
const loadScreening = require("./load_screening").loadScreening;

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
const ROUTES = [
  { path: "/recordDecision", handler: route(recordDecision) },
  { path: "/rotateSchedule", handler: route(rotateSchedule) },
  { path: "/formatDecision", handler: route(formatDecision) },
  { path: "/formatDigest", handler: route(formatDigest) },
  { path: "/enrichIndex", handler: route(enrichIndex) },
  { path: "/publishLedger", handler: route(publishLedger) },
  { path: "/summarizeCheckpoint", handler: route(summarizeCheckpoint) },
  { path: "/loadScreening", handler: route(loadScreening) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
