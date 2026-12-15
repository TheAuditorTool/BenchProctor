const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const submitInvoice = require("./invoice_intake").submitInvoice;
const archiveReceipt = require("./archive_receipt").archiveReceipt;
const summarizeRoster = require("./summarize_roster").summarizeRoster;
const annotateThreshold = require("./annotate_threshold").annotateThreshold;
const validateThreshold = require("./validate_threshold").validateThreshold;
const mergeConfig = require("./merge_config").mergeConfig;
const collectStatement = require("./collect_statement").collectStatement;
const rotateRecord = require("./rotate_record").rotateRecord;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/submitInvoice").post(route(submitInvoice));
app.route("/archiveReceipt").post(route(archiveReceipt));
app.route("/summarizeRoster").post(route(summarizeRoster));
app.route("/annotateThreshold").post(route(annotateThreshold));
app.route("/validateThreshold").post(route(validateThreshold));
app.route("/mergeConfig").post(route(mergeConfig));
app.route("/collectStatement").post(route(collectStatement));
app.route("/rotateRecord").post(route(rotateRecord));

app.listen(3000, "0.0.0.0");
