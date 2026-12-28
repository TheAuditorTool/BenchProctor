const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const storeAttachment = require("./attachment_store").storeAttachment;
const auditSnapshot = require("./audit_snapshot").auditSnapshot;
const auditMacro = require("./audit_macro").auditMacro;
const resolveIndex = require("./resolve_index").resolveIndex;
const verifyEscalation = require("./verify_escalation").verifyEscalation;
const collectLedger = require("./collect_ledger").collectLedger;
const reconcileReceipt = require("./reconcile_receipt").reconcileReceipt;
const resolveRoster = require("./resolve_roster").resolveRoster;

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

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/storeAttachment", storeAttachment);
app.post("/auditSnapshot", auditSnapshot);
app.post("/auditMacro", auditMacro);
app.post("/resolveIndex", resolveIndex);
app.post("/verifyEscalation", verifyEscalation);
app.post("/collectLedger", collectLedger);
app.post("/reconcileReceipt", reconcileReceipt);
app.post("/resolveRoster", resolveRoster);

app.listen(3000, "0.0.0.0");
