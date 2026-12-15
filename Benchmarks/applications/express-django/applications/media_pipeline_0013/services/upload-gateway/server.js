const express = require("express");
const session = require("express-session");
const multer = require("multer");

const uploadAsset = require("./asset_upload").uploadAsset;
const loadBundle = require("./load_bundle").loadBundle;
const formatSummary = require("./format_summary").formatSummary;
const fetchStream = require("./fetch_stream").fetchStream;
const exportRecord = require("./export_record").exportRecord;
const fetchPolicy = require("./fetch_policy").fetchPolicy;
const validateReport = require("./validate_report").validateReport;
const collectSchedule = require("./collect_schedule").collectSchedule;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/uploadAsset", express.Router({ mergeParams: true }).post("/", route(uploadAsset)));
app.use("/loadBundle", express.Router({ mergeParams: true }).post("/", route(loadBundle)));
app.use("/formatSummary", express.Router({ mergeParams: true }).post("/", route(formatSummary)));
app.use("/fetchStream", express.Router({ mergeParams: true }).post("/", route(fetchStream)));
app.use("/exportRecord", express.Router({ mergeParams: true }).post("/", route(exportRecord)));
app.use("/fetchPolicy", express.Router({ mergeParams: true }).post("/", route(fetchPolicy)));
app.use("/validateReport", express.Router({ mergeParams: true }).post("/", route(validateReport)));
app.use("/collectSchedule", express.Router({ mergeParams: true }).post("/", route(collectSchedule)));

app.listen(3000, "0.0.0.0");
