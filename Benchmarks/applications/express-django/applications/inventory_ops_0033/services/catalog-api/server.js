const express = require("express");
const session = require("express-session");

const lookupSku = require("./sku_lookup").lookupSku;
const reconcileHeader = require("./reconcile_header").reconcileHeader;
const renderReservation = require("./render_reservation").renderReservation;
const archiveWindow = require("./archive_window").archiveWindow;
const normalizeLedger = require("./normalize_ledger").normalizeLedger;
const exportProfile = require("./export_profile").exportProfile;
const renderReceipt = require("./render_receipt").renderReceipt;
const archiveRecord = require("./archive_record").archiveRecord;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/lookupSku", route(lookupSku));
app.post("/reconcileHeader", route(reconcileHeader));
app.post("/renderReservation", route(renderReservation));
app.post("/archiveWindow", route(archiveWindow));
app.post("/normalizeLedger", route(normalizeLedger));
app.post("/exportProfile", route(exportProfile));
app.post("/renderReceipt", route(renderReceipt));
app.post("/archiveRecord", route(archiveRecord));

app.listen(3000, "0.0.0.0");
