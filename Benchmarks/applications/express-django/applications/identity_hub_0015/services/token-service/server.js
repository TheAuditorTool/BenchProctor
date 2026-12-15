const express = require("express");
const session = require("express-session");

const mintToken = require("./token_mint").mintToken;
const summarizeReceipt = require("./summarize_receipt").summarizeReceipt;
const archiveWindow = require("./archive_window").archiveWindow;
const validateReceipt = require("./validate_receipt").validateReceipt;
const verifyLedger = require("./verify_ledger").verifyLedger;
const exportCheckpoint = require("./export_checkpoint").exportCheckpoint;
const normalizeRoster = require("./normalize_roster").normalizeRoster;
const normalizeManifest = require("./normalize_manifest").normalizeManifest;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/mintToken", route(mintToken));
app.post("/summarizeReceipt", route(summarizeReceipt));
app.post("/archiveWindow", route(archiveWindow));
app.post("/validateReceipt", route(validateReceipt));
app.post("/verifyLedger", route(verifyLedger));
app.post("/exportCheckpoint", route(exportCheckpoint));
app.post("/normalizeRoster", route(normalizeRoster));
app.post("/normalizeManifest", route(normalizeManifest));

app.listen(3000, "0.0.0.0");
