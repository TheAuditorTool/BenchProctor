const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const issueRefund = require("./refund_issue").issueRefund;
const annotateBatch = require("./annotate_batch").annotateBatch;
const verifyProfile = require("./verify_profile").verifyProfile;
const pruneInvoice = require("./prune_invoice").pruneInvoice;
const enrichStatement = require("./enrich_statement").enrichStatement;
const prunePolicy = require("./prune_policy").prunePolicy;
const formatRoster = require("./format_roster").formatRoster;
const reconcileStatement = require("./reconcile_statement").reconcileStatement;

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/issueRefund", handler: issueRefund },
  { path: "/annotateBatch", handler: annotateBatch },
  { path: "/verifyProfile", handler: verifyProfile },
  { path: "/pruneInvoice", handler: pruneInvoice },
  { path: "/enrichStatement", handler: enrichStatement },
  { path: "/prunePolicy", handler: prunePolicy },
  { path: "/formatRoster", handler: formatRoster },
  { path: "/reconcileStatement", handler: reconcileStatement },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
