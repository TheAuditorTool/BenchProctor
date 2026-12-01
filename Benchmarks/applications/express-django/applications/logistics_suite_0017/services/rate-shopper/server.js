const express = require("express");
const session = require("express-session");

const shopRate = require("./rate_shop").shopRate;
const exportCheckpoint = require("./export_checkpoint").exportCheckpoint;
const summarizePolicy = require("./summarize_policy").summarizePolicy;
const archiveReport = require("./archive_report").archiveReport;
const mergeBundle = require("./merge_bundle").mergeBundle;
const mergeReceipt = require("./merge_receipt").mergeReceipt;
const verifyProfile = require("./verify_profile").verifyProfile;
const compactLabel = require("./compact_label").compactLabel;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/shopRate", route(shopRate));
app.post("/exportCheckpoint", route(exportCheckpoint));
app.post("/summarizePolicy", route(summarizePolicy));
app.post("/archiveReport", route(archiveReport));
app.post("/mergeBundle", route(mergeBundle));
app.post("/mergeReceipt", route(mergeReceipt));
app.post("/verifyProfile", route(verifyProfile));
app.post("/compactLabel/:id", route(compactLabel));

app.listen(3000, "0.0.0.0");
