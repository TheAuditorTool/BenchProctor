const express = require("express");
const session = require("express-session");

const publishMessage = require("./message_publish").publishMessage;
const verifySnapshot = require("./verify_snapshot").verifySnapshot;
const summarizePolicy = require("./summarize_policy").summarizePolicy;
const formatChannel = require("./format_channel").formatChannel;
const resolveRecord = require("./resolve_record").resolveRecord;
const compactProfile = require("./compact_profile").compactProfile;
const enrichManifest = require("./enrich_manifest").enrichManifest;
const reconcileLedger = require("./reconcile_ledger").reconcileLedger;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/publishMessage", publishMessage);
app.post("/verifySnapshot", verifySnapshot);
app.post("/summarizePolicy", summarizePolicy);
app.post("/formatChannel", formatChannel);
app.post("/resolveRecord", resolveRecord);
app.post("/compactProfile/:id", compactProfile);
app.post("/enrichManifest", enrichManifest);
app.post("/reconcileLedger", reconcileLedger);

app.listen(3000, "0.0.0.0");
