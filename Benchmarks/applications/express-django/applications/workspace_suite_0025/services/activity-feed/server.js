const express = require("express");
const session = require("express-session");
const multer = require("multer");

const streamActivity = require("./activity_stream").streamActivity;
const mergeManifest = require("./merge_manifest").mergeManifest;
const summarizeHeader = require("./summarize_header").summarizeHeader;
const mergeLedger = require("./merge_ledger").mergeLedger;
const compactSnapshot = require("./compact_snapshot").compactSnapshot;
const formatManifest = require("./format_manifest").formatManifest;
const reconcileHeader = require("./reconcile_header").reconcileHeader;
const mergeSummary = require("./merge_summary").mergeSummary;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/streamActivity").post(streamActivity);
app.route("/mergeManifest").post(mergeManifest);
app.route("/summarizeHeader").post(summarizeHeader);
app.route("/mergeLedger").post(mergeLedger);
app.route("/compactSnapshot").post(compactSnapshot);
app.route("/formatManifest").post(formatManifest);
app.route("/reconcileHeader").post(reconcileHeader);
app.route("/mergeSummary").post(mergeSummary);

app.listen(3000, "0.0.0.0");
