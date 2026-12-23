const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const pullSupplierFeed = require("./supplier_feed").pullSupplierFeed;
const renderReservation = require("./render_reservation").renderReservation;
const rotateBatch = require("./rotate_batch").rotateBatch;
const validateDigest = require("./validate_digest").validateDigest;
const annotateIndex = require("./annotate_index").annotateIndex;
const reconcileConfig = require("./reconcile_config").reconcileConfig;
const exportHeader = require("./export_header").exportHeader;
const annotateLedger = require("./annotate_ledger").annotateLedger;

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

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/pullSupplierFeed", pullSupplierFeed);
app.post("/renderReservation", renderReservation);
app.post("/rotateBatch", rotateBatch);
app.post("/validateDigest", validateDigest);
app.post("/annotateIndex", annotateIndex);
app.post("/reconcileConfig", reconcileConfig);
app.post("/exportHeader", exportHeader);
app.post("/annotateLedger", annotateLedger);

app.listen(3000, "0.0.0.0");
