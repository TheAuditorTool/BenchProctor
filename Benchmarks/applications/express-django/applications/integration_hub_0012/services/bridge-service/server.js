const express = require("express");
const session = require("express-session");
const multer = require("multer");

const bridgeQueue = require("./queue_bridge").bridgeQueue;
const exportPartner = require("./export_partner").exportPartner;
const exportReceipt = require("./export_receipt").exportReceipt;
const resolveThreshold = require("./resolve_threshold").resolveThreshold;
const collectLedger = require("./collect_ledger").collectLedger;
const fetchPartner = require("./fetch_partner").fetchPartner;
const formatCheckpoint = require("./format_checkpoint").formatCheckpoint;
const enrichManifest = require("./enrich_manifest").enrichManifest;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/bridgeQueue", route(bridgeQueue));
app.post("/exportPartner", route(exportPartner));
app.post("/exportReceipt", route(exportReceipt));
app.post("/resolveThreshold/:id", route(resolveThreshold));
app.post("/collectLedger", route(collectLedger));
app.post("/fetchPartner", route(fetchPartner));
app.post("/formatCheckpoint", route(formatCheckpoint));
app.post("/enrichManifest", route(enrichManifest));

app.listen(3000, "0.0.0.0");
