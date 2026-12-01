const express = require("express");
const session = require("express-session");

const registerService = require("./service_register").registerService;
const enrichConfig = require("./enrich_config").enrichConfig;
const auditSchedule = require("./audit_schedule").auditSchedule;
const compactProfile = require("./compact_profile").compactProfile;
const compactTenant = require("./compact_tenant").compactTenant;
const archiveThreshold = require("./archive_threshold").archiveThreshold;
const pruneReceipt = require("./prune_receipt").pruneReceipt;
const rotateQuota = require("./rotate_quota").rotateQuota;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/registerService", registerService);
app.post("/enrichConfig", enrichConfig);
app.post("/auditSchedule", auditSchedule);
app.post("/compactProfile", compactProfile);
app.post("/compactTenant", compactTenant);
app.post("/archiveThreshold", archiveThreshold);
app.post("/pruneReceipt", pruneReceipt);
app.post("/rotateQuota", rotateQuota);

app.listen(3000, "0.0.0.0");
