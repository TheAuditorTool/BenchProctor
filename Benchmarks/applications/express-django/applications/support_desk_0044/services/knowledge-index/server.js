const express = require("express");
const session = require("express-session");
const multer = require("multer");

const searchKnowledge = require("./knowledge_search").searchKnowledge;
const verifyManifest = require("./verify_manifest").verifyManifest;
const annotateSummary = require("./annotate_summary").annotateSummary;
const resolveProfile = require("./resolve_profile").resolveProfile;
const renderRoster = require("./render_roster").renderRoster;
const summarizeReceipt = require("./summarize_receipt").summarizeReceipt;
const normalizePolicy = require("./normalize_policy").normalizePolicy;
const loadCheckpoint = require("./load_checkpoint").loadCheckpoint;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/searchKnowledge", searchKnowledge);
app.post("/verifyManifest", verifyManifest);
app.post("/annotateSummary", annotateSummary);
app.post("/resolveProfile", resolveProfile);
app.post("/renderRoster", renderRoster);
app.post("/summarizeReceipt", summarizeReceipt);
app.post("/normalizePolicy", normalizePolicy);
app.post("/loadCheckpoint", loadCheckpoint);

app.listen(3000, "0.0.0.0");
