const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const lookupSku = require("./sku_lookup").lookupSku;
const auditManifest = require("./audit_manifest").auditManifest;
const archiveLedger = require("./archive_ledger").archiveLedger;
const annotateStock = require("./annotate_stock").annotateStock;
const compactWindow = require("./compact_window").compactWindow;
const summarizeConfig = require("./summarize_config").summarizeConfig;
const validateCheckpoint = require("./validate_checkpoint").validateCheckpoint;
const publishSupplier = require("./publish_supplier").publishSupplier;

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

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/lookupSku", handler: lookupSku },
  { path: "/auditManifest", handler: auditManifest },
  { path: "/archiveLedger/:id", handler: archiveLedger },
  { path: "/annotateStock", handler: annotateStock },
  { path: "/compactWindow", handler: compactWindow },
  { path: "/summarizeConfig/:id", handler: summarizeConfig },
  { path: "/validateCheckpoint/:id", handler: validateCheckpoint },
  { path: "/publishSupplier/:id", handler: publishSupplier },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
