const express = require("express");
const session = require("express-session");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const bridgeQueue = require("./queue_bridge").bridgeQueue;
const validateIndex = require("./validate_index").validateIndex;
const fetchSummary = require("./fetch_summary").fetchSummary;
const enrichBundle = require("./enrich_bundle").enrichBundle;
const compactManifest = require("./compact_manifest").compactManifest;
const renderReport = require("./render_report").renderReport;
const archiveRoster = require("./archive_roster").archiveRoster;
const loadDigest = require("./load_digest").loadDigest;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/bridgeQueue", route(bridgeQueue));
app.post("/validateIndex", route(validateIndex));
app.post("/fetchSummary", route(fetchSummary));
app.post("/enrichBundle", route(enrichBundle));
app.post("/compactManifest", route(compactManifest));
app.post("/renderReport/:id", route(renderReport));
app.post("/archiveRoster", route(archiveRoster));
app.post("/loadDigest", route(loadDigest));

app.listen(3000, "0.0.0.0");
