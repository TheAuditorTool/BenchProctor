const express = require("express");
const session = require("express-session");

const verifySignature = require("./signature_verify").verifySignature;
const loadBatch = require("./load_batch").loadBatch;
const exportReceipt = require("./export_receipt").exportReceipt;
const enrichWebhook = require("./enrich_webhook").enrichWebhook;
const collectSchedule = require("./collect_schedule").collectSchedule;
const summarizePartner = require("./summarize_partner").summarizePartner;
const auditCheckpoint = require("./audit_checkpoint").auditCheckpoint;
const buildProfile = require("./build_profile").buildProfile;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/verifySignature", verifySignature);
app.post("/loadBatch", loadBatch);
app.post("/exportReceipt", exportReceipt);
app.post("/enrichWebhook", enrichWebhook);
app.post("/collectSchedule", collectSchedule);
app.post("/summarizePartner", summarizePartner);
app.post("/auditCheckpoint", auditCheckpoint);
app.post("/buildProfile", buildProfile);

app.listen(3000, "0.0.0.0");
