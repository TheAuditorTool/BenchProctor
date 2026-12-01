const express = require("express");
const session = require("express-session");
const multer = require("multer");

const fillTemplate = require("./template_fill").fillTemplate;
const buildSchedule = require("./build_schedule").buildSchedule;
const buildPolicy = require("./build_policy").buildPolicy;
const formatIndex = require("./format_index").formatIndex;
const auditSchedule = require("./audit_schedule").auditSchedule;
const collectReport = require("./collect_report").collectReport;
const mergeWindow = require("./merge_window").mergeWindow;
const validateHeader = require("./validate_header").validateHeader;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/fillTemplate", fillTemplate);
app.post("/buildSchedule", buildSchedule);
app.post("/buildPolicy", buildPolicy);
app.post("/formatIndex", formatIndex);
app.post("/auditSchedule", auditSchedule);
app.post("/collectReport", collectReport);
app.post("/mergeWindow", mergeWindow);
app.post("/validateHeader", validateHeader);

app.listen(3000, "0.0.0.0");
