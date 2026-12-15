const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const submitInvoice = require("./invoice_intake").submitInvoice;
const reconcileCheckpoint = require("./reconcile_checkpoint").reconcileCheckpoint;
const validateSnapshot = require("./validate_snapshot").validateSnapshot;
const collectManifest = require("./collect_manifest").collectManifest;
const fetchSchedule = require("./fetch_schedule").fetchSchedule;
const annotateBatch = require("./annotate_batch").annotateBatch;
const validateSummary = require("./validate_summary").validateSummary;
const publishThreshold = require("./publish_threshold").publishThreshold;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/submitInvoice").post(submitInvoice);
app.route("/reconcileCheckpoint").post(reconcileCheckpoint);
app.route("/validateSnapshot").post(validateSnapshot);
app.route("/collectManifest").post(collectManifest);
app.route("/fetchSchedule").post(fetchSchedule);
app.route("/annotateBatch").post(annotateBatch);
app.route("/validateSummary").post(validateSummary);
app.route("/publishThreshold").post(publishThreshold);

app.listen(3000, "0.0.0.0");
