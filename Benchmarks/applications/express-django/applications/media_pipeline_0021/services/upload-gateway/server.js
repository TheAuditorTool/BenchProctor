const express = require("express");
const session = require("express-session");

const uploadAsset = require("./asset_upload").uploadAsset;
const compactSchedule = require("./compact_schedule").compactSchedule;
const collectLedger = require("./collect_ledger").collectLedger;
const fetchThreshold = require("./fetch_threshold").fetchThreshold;
const rotateReceipt = require("./rotate_receipt").rotateReceipt;
const annotateConfig = require("./annotate_config").annotateConfig;
const renderRoster = require("./render_roster").renderRoster;
const summarizeManifest = require("./summarize_manifest").summarizeManifest;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/uploadAsset", uploadAsset);
app.post("/compactSchedule", compactSchedule);
app.post("/collectLedger", collectLedger);
app.post("/fetchThreshold", fetchThreshold);
app.post("/rotateReceipt", rotateReceipt);
app.post("/annotateConfig", annotateConfig);
app.post("/renderRoster", renderRoster);
app.post("/summarizeManifest", summarizeManifest);

app.listen(3000, "0.0.0.0");
