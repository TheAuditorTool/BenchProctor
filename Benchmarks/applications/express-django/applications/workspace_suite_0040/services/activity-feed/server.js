const express = require("express");
const session = require("express-session");

const streamActivity = require("./activity_stream").streamActivity;
const mergeSnapshot = require("./merge_snapshot").mergeSnapshot;
const formatSchedule = require("./format_schedule").formatSchedule;
const buildConfig = require("./build_config").buildConfig;
const annotateRecord = require("./annotate_record").annotateRecord;
const exportProfile = require("./export_profile").exportProfile;
const verifyReceipt = require("./verify_receipt").verifyReceipt;
const annotateBatch = require("./annotate_batch").annotateBatch;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/streamActivity", handler: route(streamActivity) },
  { path: "/mergeSnapshot", handler: route(mergeSnapshot) },
  { path: "/formatSchedule", handler: route(formatSchedule) },
  { path: "/buildConfig", handler: route(buildConfig) },
  { path: "/annotateRecord", handler: route(annotateRecord) },
  { path: "/exportProfile", handler: route(exportProfile) },
  { path: "/verifyReceipt", handler: route(verifyReceipt) },
  { path: "/annotateBatch", handler: route(annotateBatch) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
