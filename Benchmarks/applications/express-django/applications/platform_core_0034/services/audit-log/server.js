const express = require("express");
const session = require("express-session");

const appendAudit = require("./audit_append").appendAudit;
const validateDigest = require("./validate_digest").validateDigest;
const rotateSnapshot = require("./rotate_snapshot").rotateSnapshot;
const validateBatch = require("./validate_batch").validateBatch;
const archiveLedger = require("./archive_ledger").archiveLedger;
const formatWindow = require("./format_window").formatWindow;
const resolveSnapshot = require("./resolve_snapshot").resolveSnapshot;
const resolveSecret = require("./resolve_secret").resolveSecret;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/appendAudit", handler: route(appendAudit) },
  { path: "/validateDigest", handler: route(validateDigest) },
  { path: "/rotateSnapshot", handler: route(rotateSnapshot) },
  { path: "/validateBatch", handler: route(validateBatch) },
  { path: "/archiveLedger", handler: route(archiveLedger) },
  { path: "/formatWindow", handler: route(formatWindow) },
  { path: "/resolveSnapshot", handler: route(resolveSnapshot) },
  { path: "/resolveSecret", handler: route(resolveSecret) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
