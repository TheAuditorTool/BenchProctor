const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const promoteCanary = require("./canary_promote").promoteCanary;
const renderConfig = require("./render_config").renderConfig;
const annotateReceipt = require("./annotate_receipt").annotateReceipt;
const summarizeCanary = require("./summarize_canary").summarizeCanary;
const reconcileLedger = require("./reconcile_ledger").reconcileLedger;
const renderSchedule = require("./render_schedule").renderSchedule;
const reconcilePolicy = require("./reconcile_policy").reconcilePolicy;
const archiveBundle = require("./archive_bundle").archiveBundle;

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
app.post("/promoteCanary", route(promoteCanary));
app.post("/renderConfig", route(renderConfig));
app.post("/annotateReceipt", route(annotateReceipt));
app.post("/summarizeCanary", route(summarizeCanary));
app.post("/reconcileLedger", route(reconcileLedger));
app.post("/renderSchedule", route(renderSchedule));
app.post("/reconcilePolicy", route(reconcilePolicy));
app.post("/archiveBundle", route(archiveBundle));

app.listen(3000, "0.0.0.0");
