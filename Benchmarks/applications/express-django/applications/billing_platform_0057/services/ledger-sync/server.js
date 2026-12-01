const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const postLedgerEntry = require("./ledger_post").postLedgerEntry;
const exportRecord = require("./export_record").exportRecord;
const reconcileInvoice = require("./reconcile_invoice").reconcileInvoice;
const mergeLedger = require("./merge_ledger").mergeLedger;
const formatRecord = require("./format_record").formatRecord;
const verifyWindow = require("./verify_window").verifyWindow;
const verifyCharge = require("./verify_charge").verifyCharge;
const resolveRoster = require("./resolve_roster").resolveRoster;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/postLedgerEntry", postLedgerEntry);
app.post("/exportRecord", exportRecord);
app.post("/reconcileInvoice", reconcileInvoice);
app.post("/mergeLedger", mergeLedger);
app.post("/formatRecord", formatRecord);
app.post("/verifyWindow", verifyWindow);
app.post("/verifyCharge", verifyCharge);
app.post("/resolveRoster", resolveRoster);

app.listen(3000, "0.0.0.0");
