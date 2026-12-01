const express = require("express");
const session = require("express-session");
const multer = require("multer");

const requestReturn = require("./return_request").requestReturn;
const collectReport = require("./collect_report").collectReport;
const summarizeManifest = require("./summarize_manifest").summarizeManifest;
const verifyWindow = require("./verify_window").verifyWindow;
const resolveReceipt = require("./resolve_receipt").resolveReceipt;
const formatThreshold = require("./format_threshold").formatThreshold;
const enrichLedger = require("./enrich_ledger").enrichLedger;
const exportWindow = require("./export_window").exportWindow;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/requestReturn", requestReturn);
app.post("/collectReport", collectReport);
app.post("/summarizeManifest", summarizeManifest);
app.post("/verifyWindow/:id", verifyWindow);
app.post("/resolveReceipt", resolveReceipt);
app.post("/formatThreshold", formatThreshold);
app.post("/enrichLedger", enrichLedger);
app.post("/exportWindow", exportWindow);

app.listen(3000, "0.0.0.0");
