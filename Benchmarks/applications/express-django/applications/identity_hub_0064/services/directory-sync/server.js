const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const syncDirectory = require("./directory_sync").syncDirectory;
const archiveSchedule = require("./archive_schedule").archiveSchedule;
const loadDigest = require("./load_digest").loadDigest;
const formatDevice = require("./format_device").formatDevice;
const collectWindow = require("./collect_window").collectWindow;
const verifyToken = require("./verify_token").verifyToken;
const formatCheckpoint = require("./format_checkpoint").formatCheckpoint;
const formatLedger = require("./format_ledger").formatLedger;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/syncDirectory", route(syncDirectory));
app.post("/archiveSchedule", route(archiveSchedule));
app.post("/loadDigest", route(loadDigest));
app.post("/formatDevice", route(formatDevice));
app.post("/collectWindow", route(collectWindow));
app.post("/verifyToken", route(verifyToken));
app.post("/formatCheckpoint", route(formatCheckpoint));
app.post("/formatLedger", route(formatLedger));

app.listen(3000, "0.0.0.0");
