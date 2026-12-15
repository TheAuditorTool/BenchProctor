const express = require("express");
const session = require("express-session");
const multer = require("multer");

const queueFulfillment = require("./fulfillment_queue").queueFulfillment;
const fetchSnapshot = require("./fetch_snapshot").fetchSnapshot;
const exportFulfillment = require("./export_fulfillment").exportFulfillment;
const annotateCheckpoint = require("./annotate_checkpoint").annotateCheckpoint;
const mergeSchedule = require("./merge_schedule").mergeSchedule;
const auditPolicy = require("./audit_policy").auditPolicy;
const renderReport = require("./render_report").renderReport;
const pruneThreshold = require("./prune_threshold").pruneThreshold;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/queueFulfillment", express.Router({ mergeParams: true }).post("/", queueFulfillment));
app.use("/fetchSnapshot", express.Router({ mergeParams: true }).post("/", fetchSnapshot));
app.use("/exportFulfillment", express.Router({ mergeParams: true }).post("/", exportFulfillment));
app.use("/annotateCheckpoint", express.Router({ mergeParams: true }).post("/", annotateCheckpoint));
app.use("/mergeSchedule", express.Router({ mergeParams: true }).post("/", mergeSchedule));
app.use("/auditPolicy", express.Router({ mergeParams: true }).post("/", auditPolicy));
app.use("/renderReport", express.Router({ mergeParams: true }).post("/", renderReport));
app.use("/pruneThreshold", express.Router({ mergeParams: true }).post("/", pruneThreshold));

app.listen(3000, "0.0.0.0");
