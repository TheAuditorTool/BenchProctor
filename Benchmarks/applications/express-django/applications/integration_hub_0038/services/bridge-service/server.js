const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const bridgeQueue = require("./queue_bridge").bridgeQueue;
const fetchDigest = require("./fetch_digest").fetchDigest;
const compactReport = require("./compact_report").compactReport;
const auditHeader = require("./audit_header").auditHeader;
const fetchReport = require("./fetch_report").fetchReport;
const annotateBundle = require("./annotate_bundle").annotateBundle;
const archivePartner = require("./archive_partner").archivePartner;
const formatRoster = require("./format_roster").formatRoster;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/bridgeQueue", route(bridgeQueue));
app.post("/fetchDigest", route(fetchDigest));
app.post("/compactReport", route(compactReport));
app.post("/auditHeader/:id", route(auditHeader));
app.post("/fetchReport", route(fetchReport));
app.post("/annotateBundle", route(annotateBundle));
app.post("/archivePartner", route(archivePartner));
app.post("/formatRoster", route(formatRoster));

app.listen(3000, "0.0.0.0");
