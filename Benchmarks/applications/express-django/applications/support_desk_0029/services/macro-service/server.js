const express = require("express");
const session = require("express-session");

const applyMacro = require("./macro_apply").applyMacro;
const renderThreshold = require("./render_threshold").renderThreshold;
const summarizeRoster = require("./summarize_roster").summarizeRoster;
const summarizeHeader = require("./summarize_header").summarizeHeader;
const buildWindow = require("./build_window").buildWindow;
const verifyConfig = require("./verify_config").verifyConfig;
const resolveSnapshot = require("./resolve_snapshot").resolveSnapshot;
const summarizeSnapshot = require("./summarize_snapshot").summarizeSnapshot;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/applyMacro", route(applyMacro));
app.post("/renderThreshold", route(renderThreshold));
app.post("/summarizeRoster", route(summarizeRoster));
app.post("/summarizeHeader", route(summarizeHeader));
app.post("/buildWindow", route(buildWindow));
app.post("/verifyConfig", route(verifyConfig));
app.post("/resolveSnapshot", route(resolveSnapshot));
app.post("/summarizeSnapshot", route(summarizeSnapshot));

app.listen(3000, "0.0.0.0");
