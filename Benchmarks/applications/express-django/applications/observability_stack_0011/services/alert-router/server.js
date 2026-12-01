const express = require("express");
const session = require("express-session");

const routeAlert = require("./alert_route").routeAlert;
const renderAlert = require("./render_alert").renderAlert;
const collectThreshold = require("./collect_threshold").collectThreshold;
const auditIndex = require("./audit_index").auditIndex;
const validateHeader = require("./validate_header").validateHeader;
const loadProfile = require("./load_profile").loadProfile;
const resolveTrace = require("./resolve_trace").resolveTrace;
const buildCheckpoint = require("./build_checkpoint").buildCheckpoint;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/routeAlert", routeAlert);
app.post("/renderAlert", renderAlert);
app.post("/collectThreshold", collectThreshold);
app.post("/auditIndex", auditIndex);
app.post("/validateHeader", validateHeader);
app.post("/loadProfile", loadProfile);
app.post("/resolveTrace", resolveTrace);
app.post("/buildCheckpoint", buildCheckpoint);

app.listen(3000, "0.0.0.0");
