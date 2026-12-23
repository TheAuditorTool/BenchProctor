const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const adjustStock = require("./stock_adjust").adjustStock;
const archiveSummary = require("./archive_summary").archiveSummary;
const exportWindow = require("./export_window").exportWindow;
const auditRoster = require("./audit_roster").auditRoster;
const verifyDigest = require("./verify_digest").verifyDigest;
const reconcileCheckpoint = require("./reconcile_checkpoint").reconcileCheckpoint;
const resolveAllocation = require("./resolve_allocation").resolveAllocation;
const summarizeReport = require("./summarize_report").summarizeReport;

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/adjustStock").post(adjustStock);
app.route("/archiveSummary").post(archiveSummary);
app.route("/exportWindow/:id").post(exportWindow);
app.route("/auditRoster").post(auditRoster);
app.route("/verifyDigest").post(verifyDigest);
app.route("/reconcileCheckpoint").post(reconcileCheckpoint);
app.route("/resolveAllocation").post(resolveAllocation);
app.route("/summarizeReport").post(summarizeReport);

app.listen(3000, "0.0.0.0");
