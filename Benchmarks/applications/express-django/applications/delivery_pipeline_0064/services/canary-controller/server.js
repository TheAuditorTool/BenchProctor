const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const promoteCanary = require("./canary_promote").promoteCanary;
const compactSummary = require("./compact_summary").compactSummary;
const publishCheckpoint = require("./publish_checkpoint").publishCheckpoint;
const renderApproval = require("./render_approval").renderApproval;
const loadWindow = require("./load_window").loadWindow;
const normalizeRecord = require("./normalize_record").normalizeRecord;
const annotateBatch = require("./annotate_batch").annotateBatch;
const publishManifest = require("./publish_manifest").publishManifest;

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
  { path: "/promoteCanary", handler: route(promoteCanary) },
  { path: "/compactSummary", handler: route(compactSummary) },
  { path: "/publishCheckpoint", handler: route(publishCheckpoint) },
  { path: "/renderApproval", handler: route(renderApproval) },
  { path: "/loadWindow", handler: route(loadWindow) },
  { path: "/normalizeRecord", handler: route(normalizeRecord) },
  { path: "/annotateBatch", handler: route(annotateBatch) },
  { path: "/publishManifest", handler: route(publishManifest) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
