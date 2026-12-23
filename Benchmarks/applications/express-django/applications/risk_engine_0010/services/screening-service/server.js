const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const runScreening = require("./screening_run").runScreening;
const fetchHeader = require("./fetch_header").fetchHeader;
const loadThreshold = require("./load_threshold").loadThreshold;
const rotateDecision = require("./rotate_decision").rotateDecision;
const rotateRoster = require("./rotate_roster").rotateRoster;
const validateScreening = require("./validate_screening").validateScreening;
const buildScreening = require("./build_screening").buildScreening;
const compactRoster = require("./compact_roster").compactRoster;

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
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/runScreening", handler: route(runScreening) },
  { path: "/fetchHeader", handler: route(fetchHeader) },
  { path: "/loadThreshold", handler: route(loadThreshold) },
  { path: "/rotateDecision", handler: route(rotateDecision) },
  { path: "/rotateRoster", handler: route(rotateRoster) },
  { path: "/validateScreening", handler: route(validateScreening) },
  { path: "/buildScreening", handler: route(buildScreening) },
  { path: "/compactRoster", handler: route(compactRoster) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
