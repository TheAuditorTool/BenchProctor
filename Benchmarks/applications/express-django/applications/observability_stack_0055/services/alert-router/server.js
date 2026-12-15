const express = require("express");
const session = require("express-session");
const multer = require("multer");

const routeAlert = require("./alert_route").routeAlert;
const renderDigest = require("./render_digest").renderDigest;
const publishRoster = require("./publish_roster").publishRoster;
const buildTrace = require("./build_trace").buildTrace;
const mergeWindow = require("./merge_window").mergeWindow;
const summarizeThreshold = require("./summarize_threshold").summarizeThreshold;
const compactAlert = require("./compact_alert").compactAlert;
const validateHeader = require("./validate_header").validateHeader;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/routeAlert", express.Router({ mergeParams: true }).post("/", routeAlert));
app.use("/renderDigest", express.Router({ mergeParams: true }).post("/", renderDigest));
app.use("/publishRoster", express.Router({ mergeParams: true }).post("/", publishRoster));
app.use("/buildTrace/:id", express.Router({ mergeParams: true }).post("/", buildTrace));
app.use("/mergeWindow", express.Router({ mergeParams: true }).post("/", mergeWindow));
app.use("/summarizeThreshold", express.Router({ mergeParams: true }).post("/", summarizeThreshold));
app.use("/compactAlert", express.Router({ mergeParams: true }).post("/", compactAlert));
app.use("/validateHeader", express.Router({ mergeParams: true }).post("/", validateHeader));

app.listen(3000, "0.0.0.0");
