const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const applyWatermark = require("./watermark_apply").applyWatermark;
const buildRendition = require("./build_rendition").buildRendition;
const fetchRendition = require("./fetch_rendition").fetchRendition;
const publishSnapshot = require("./publish_snapshot").publishSnapshot;
const buildSchedule = require("./build_schedule").buildSchedule;
const enrichIndex = require("./enrich_index").enrichIndex;
const loadThreshold = require("./load_threshold").loadThreshold;
const mergeSchedule = require("./merge_schedule").mergeSchedule;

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
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/applyWatermark", handler: route(applyWatermark) },
  { path: "/buildRendition", handler: route(buildRendition) },
  { path: "/fetchRendition", handler: route(fetchRendition) },
  { path: "/publishSnapshot", handler: route(publishSnapshot) },
  { path: "/buildSchedule", handler: route(buildSchedule) },
  { path: "/enrichIndex", handler: route(enrichIndex) },
  { path: "/loadThreshold", handler: route(loadThreshold) },
  { path: "/mergeSchedule", handler: route(mergeSchedule) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
