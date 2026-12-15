const express = require("express");
const session = require("express-session");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const pushSyndication = require("./syndication_push").pushSyndication;
const archivePolicy = require("./archive_policy").archivePolicy;
const formatConfig = require("./format_config").formatConfig;
const renderProfile = require("./render_profile").renderProfile;
const rotateRecord = require("./rotate_record").rotateRecord;
const archiveProfile = require("./archive_profile").archiveProfile;
const buildBatch = require("./build_batch").buildBatch;
const pruneReceipt = require("./prune_receipt").pruneReceipt;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/pushSyndication", handler: route(pushSyndication) },
  { path: "/archivePolicy", handler: route(archivePolicy) },
  { path: "/formatConfig", handler: route(formatConfig) },
  { path: "/renderProfile", handler: route(renderProfile) },
  { path: "/rotateRecord", handler: route(rotateRecord) },
  { path: "/archiveProfile", handler: route(archiveProfile) },
  { path: "/buildBatch", handler: route(buildBatch) },
  { path: "/pruneReceipt", handler: route(pruneReceipt) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
