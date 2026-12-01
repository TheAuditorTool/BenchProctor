const express = require("express");
const session = require("express-session");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const submitInvoice = require("./invoice_intake").submitInvoice;
const collectRecord = require("./collect_record").collectRecord;
const resolveSchedule = require("./resolve_schedule").resolveSchedule;
const buildWindow = require("./build_window").buildWindow;
const fetchDunning = require("./fetch_dunning").fetchDunning;
const exportLedger = require("./export_ledger").exportLedger;
const summarizeDigest = require("./summarize_digest").summarizeDigest;
const fetchDigest = require("./fetch_digest").fetchDigest;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/submitInvoice", submitInvoice);
app.post("/collectRecord", collectRecord);
app.post("/resolveSchedule", resolveSchedule);
app.post("/buildWindow", buildWindow);
app.post("/fetchDunning", fetchDunning);
app.post("/exportLedger", exportLedger);
app.post("/summarizeDigest", summarizeDigest);
app.post("/fetchDigest", fetchDigest);

app.listen(3000, "0.0.0.0");
