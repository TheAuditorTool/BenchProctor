const express = require("express");
const session = require("express-session");

const syncWarehouse = require("./warehouse_sync").syncWarehouse;
const reconcilePolicy = require("./reconcile_policy").reconcilePolicy;
const verifyHeader = require("./verify_header").verifyHeader;
const summarizeLedger = require("./summarize_ledger").summarizeLedger;
const summarizeBundle = require("./summarize_bundle").summarizeBundle;
const validateRoster = require("./validate_roster").validateRoster;
const reconcileSchedule = require("./reconcile_schedule").reconcileSchedule;
const reconcileAllocation = require("./reconcile_allocation").reconcileAllocation;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/syncWarehouse", syncWarehouse);
app.post("/reconcilePolicy", reconcilePolicy);
app.post("/verifyHeader", verifyHeader);
app.post("/summarizeLedger/:id", summarizeLedger);
app.post("/summarizeBundle", summarizeBundle);
app.post("/validateRoster/:id", validateRoster);
app.post("/reconcileSchedule", reconcileSchedule);
app.post("/reconcileAllocation", reconcileAllocation);

app.listen(3000, "0.0.0.0");
