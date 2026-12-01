const express = require("express");
const session = require("express-session");

const openDispute = require("./dispute_open").openDispute;
const rotateConfig = require("./rotate_config").rotateConfig;
const mergeReport = require("./merge_report").mergeReport;
const renderSummary = require("./render_summary").renderSummary;
const auditConfig = require("./audit_config").auditConfig;
const publishDispute = require("./publish_dispute").publishDispute;
const resolveWindow = require("./resolve_window").resolveWindow;
const publishThreshold = require("./publish_threshold").publishThreshold;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/openDispute", openDispute);
app.post("/rotateConfig", rotateConfig);
app.post("/mergeReport", mergeReport);
app.post("/renderSummary", renderSummary);
app.post("/auditConfig/:id", auditConfig);
app.post("/publishDispute", publishDispute);
app.post("/resolveWindow", resolveWindow);
app.post("/publishThreshold", publishThreshold);

app.listen(3000, "0.0.0.0");
