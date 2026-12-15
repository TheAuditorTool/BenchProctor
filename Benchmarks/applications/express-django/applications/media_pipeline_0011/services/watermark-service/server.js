const express = require("express");
const session = require("express-session");

const applyWatermark = require("./watermark_apply").applyWatermark;
const buildProfile = require("./build_profile").buildProfile;
const renderAsset = require("./render_asset").renderAsset;
const annotateCheckpoint = require("./annotate_checkpoint").annotateCheckpoint;
const summarizeSnapshot = require("./summarize_snapshot").summarizeSnapshot;
const publishSnapshot = require("./publish_snapshot").publishSnapshot;
const annotateRecord = require("./annotate_record").annotateRecord;
const archivePolicy = require("./archive_policy").archivePolicy;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/applyWatermark").post(route(applyWatermark));
app.route("/buildProfile").post(route(buildProfile));
app.route("/renderAsset").post(route(renderAsset));
app.route("/annotateCheckpoint").post(route(annotateCheckpoint));
app.route("/summarizeSnapshot").post(route(summarizeSnapshot));
app.route("/publishSnapshot").post(route(publishSnapshot));
app.route("/annotateRecord").post(route(annotateRecord));
app.route("/archivePolicy").post(route(archivePolicy));

app.listen(3000, "0.0.0.0");
