const express = require("express");
const session = require("express-session");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const shopRate = require("./rate_shop").shopRate;
const pruneDigest = require("./prune_digest").pruneDigest;
const collectLedger = require("./collect_ledger").collectLedger;
const auditWaybill = require("./audit_waybill").auditWaybill;
const exportManifest = require("./export_manifest").exportManifest;
const exportRecord = require("./export_record").exportRecord;
const pruneProfile = require("./prune_profile").pruneProfile;
const archiveIndex = require("./archive_index").archiveIndex;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/shopRate", handler: route(shopRate) },
  { path: "/pruneDigest", handler: route(pruneDigest) },
  { path: "/collectLedger", handler: route(collectLedger) },
  { path: "/auditWaybill", handler: route(auditWaybill) },
  { path: "/exportManifest", handler: route(exportManifest) },
  { path: "/exportRecord", handler: route(exportRecord) },
  { path: "/pruneProfile", handler: route(pruneProfile) },
  { path: "/archiveIndex", handler: route(archiveIndex) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
