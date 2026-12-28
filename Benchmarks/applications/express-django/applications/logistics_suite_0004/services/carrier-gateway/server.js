const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");

const dispatchCarrier = require("./carrier_dispatch").dispatchCarrier;
const collectDigest = require("./collect_digest").collectDigest;
const reconcileShipment = require("./reconcile_shipment").reconcileShipment;
const fetchProfile = require("./fetch_profile").fetchProfile;
const exportRecord = require("./export_record").exportRecord;
const pruneIndex = require("./prune_index").pruneIndex;
const verifyCheckpoint = require("./verify_checkpoint").verifyCheckpoint;
const pruneProfile = require("./prune_profile").pruneProfile;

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
app.use("/dispatchCarrier", express.Router({ mergeParams: true }).post("/", route(dispatchCarrier)));
app.use("/collectDigest", express.Router({ mergeParams: true }).post("/", route(collectDigest)));
app.use("/reconcileShipment", express.Router({ mergeParams: true }).post("/", route(reconcileShipment)));
app.use("/fetchProfile", express.Router({ mergeParams: true }).post("/", route(fetchProfile)));
app.use("/exportRecord", express.Router({ mergeParams: true }).post("/", route(exportRecord)));
app.use("/pruneIndex", express.Router({ mergeParams: true }).post("/", route(pruneIndex)));
app.use("/verifyCheckpoint", express.Router({ mergeParams: true }).post("/", route(verifyCheckpoint)));
app.use("/pruneProfile", express.Router({ mergeParams: true }).post("/", route(pruneProfile)));

app.listen(3000, "0.0.0.0");
