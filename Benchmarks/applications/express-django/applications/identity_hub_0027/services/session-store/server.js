const express = require("express");
const session = require("express-session");
const multer = require("multer");

const createSession = require("./session_create").createSession;
const fetchRecord = require("./fetch_record").fetchRecord;
const archiveThreshold = require("./archive_threshold").archiveThreshold;
const resolveSnapshot = require("./resolve_snapshot").resolveSnapshot;
const mergeDigest = require("./merge_digest").mergeDigest;
const resolveSchedule = require("./resolve_schedule").resolveSchedule;
const archiveSnapshot = require("./archive_snapshot").archiveSnapshot;
const validateConsent = require("./validate_consent").validateConsent;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/createSession", createSession);
app.post("/fetchRecord", fetchRecord);
app.post("/archiveThreshold", archiveThreshold);
app.post("/resolveSnapshot", resolveSnapshot);
app.post("/mergeDigest", mergeDigest);
app.post("/resolveSchedule", resolveSchedule);
app.post("/archiveSnapshot", archiveSnapshot);
app.post("/validateConsent", validateConsent);

app.listen(3000, "0.0.0.0");
