const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const authorizePayment = require("./payment_authorize").authorizePayment;
const compactDispute = require("./compact_dispute").compactDispute;
const publishReceipt = require("./publish_receipt").publishReceipt;
const annotateReport = require("./annotate_report").annotateReport;
const pruneIndex = require("./prune_index").pruneIndex;
const collectLedger = require("./collect_ledger").collectLedger;
const exportWallet = require("./export_wallet").exportWallet;
const enrichRecord = require("./enrich_record").enrichRecord;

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
app.post("/authorizePayment", route(authorizePayment));
app.post("/compactDispute", route(compactDispute));
app.post("/publishReceipt", route(publishReceipt));
app.post("/annotateReport", route(annotateReport));
app.post("/pruneIndex", route(pruneIndex));
app.post("/collectLedger/:id", route(collectLedger));
app.post("/exportWallet", route(exportWallet));
app.post("/enrichRecord", route(enrichRecord));

app.listen(3000, "0.0.0.0");
