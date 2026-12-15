const express = require("express");
const session = require("express-session");
const multer = require("multer");

const evaluateFlag = require("./flag_evaluate").evaluateFlag;
const buildSnapshot = require("./build_snapshot").buildSnapshot;
const validateSecret = require("./validate_secret").validateSecret;
const verifyFlag = require("./verify_flag").verifyFlag;
const resolveLedger = require("./resolve_ledger").resolveLedger;
const annotateReport = require("./annotate_report").annotateReport;
const summarizeTenant = require("./summarize_tenant").summarizeTenant;
const rotateSummary = require("./rotate_summary").rotateSummary;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/evaluateFlag", express.Router({ mergeParams: true }).post("/", route(evaluateFlag)));
app.use("/buildSnapshot", express.Router({ mergeParams: true }).post("/", route(buildSnapshot)));
app.use("/validateSecret", express.Router({ mergeParams: true }).post("/", route(validateSecret)));
app.use("/verifyFlag", express.Router({ mergeParams: true }).post("/", route(verifyFlag)));
app.use("/resolveLedger", express.Router({ mergeParams: true }).post("/", route(resolveLedger)));
app.use("/annotateReport", express.Router({ mergeParams: true }).post("/", route(annotateReport)));
app.use("/summarizeTenant", express.Router({ mergeParams: true }).post("/", route(summarizeTenant)));
app.use("/rotateSummary", express.Router({ mergeParams: true }).post("/", route(rotateSummary)));

app.listen(3000, "0.0.0.0");
