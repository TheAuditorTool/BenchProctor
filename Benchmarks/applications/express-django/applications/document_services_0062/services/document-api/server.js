const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const uploadDocument = require("./document_upload").uploadDocument;
const buildConfig = require("./build_config").buildConfig;
const publishReport = require("./publish_report").publishReport;
const auditThreshold = require("./audit_threshold").auditThreshold;
const enrichManifest = require("./enrich_manifest").enrichManifest;
const exportSnapshot = require("./export_snapshot").exportSnapshot;
const mergeAttachment = require("./merge_attachment").mergeAttachment;
const archiveThreshold = require("./archive_threshold").archiveThreshold;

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
const ROUTES = [
  { path: "/uploadDocument", handler: uploadDocument },
  { path: "/buildConfig", handler: buildConfig },
  { path: "/publishReport", handler: publishReport },
  { path: "/auditThreshold", handler: auditThreshold },
  { path: "/enrichManifest", handler: enrichManifest },
  { path: "/exportSnapshot", handler: exportSnapshot },
  { path: "/mergeAttachment/:id", handler: mergeAttachment },
  { path: "/archiveThreshold", handler: archiveThreshold },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
