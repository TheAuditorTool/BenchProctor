const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const quoteShipment = require("./shipment_quote").quoteShipment;
const renderBatch = require("./render_batch").renderBatch;
const annotatePolicy = require("./annotate_policy").annotatePolicy;
const validateHeader = require("./validate_header").validateHeader;
const rotateProfile = require("./rotate_profile").rotateProfile;
const exportReport = require("./export_report").exportReport;
const formatCheckpoint = require("./format_checkpoint").formatCheckpoint;
const annotateSnapshot = require("./annotate_snapshot").annotateSnapshot;

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req, res, next) => {
  const foreign = req.get("Sec-Fetch-Site") === "cross-site";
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
  { path: "/quoteShipment", handler: route(quoteShipment) },
  { path: "/renderBatch", handler: route(renderBatch) },
  { path: "/annotatePolicy/:id", handler: route(annotatePolicy) },
  { path: "/validateHeader", handler: route(validateHeader) },
  { path: "/rotateProfile", handler: route(rotateProfile) },
  { path: "/exportReport", handler: route(exportReport) },
  { path: "/formatCheckpoint", handler: route(formatCheckpoint) },
  { path: "/annotateSnapshot", handler: route(annotateSnapshot) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
