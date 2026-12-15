const express = require("express");
const session = require("express-session");
const multer = require("multer");

const publishArtifact = require("./artifact_publish").publishArtifact;
const auditHeader = require("./audit_header").auditHeader;
const formatPolicy = require("./format_policy").formatPolicy;
const buildArtifact = require("./build_artifact").buildArtifact;
const enrichSchedule = require("./enrich_schedule").enrichSchedule;
const enrichSnapshot = require("./enrich_snapshot").enrichSnapshot;
const compactCheckpoint = require("./compact_checkpoint").compactCheckpoint;
const buildRoster = require("./build_roster").buildRoster;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/publishArtifact", express.Router({ mergeParams: true }).post("/", publishArtifact));
app.use("/auditHeader", express.Router({ mergeParams: true }).post("/", auditHeader));
app.use("/formatPolicy", express.Router({ mergeParams: true }).post("/", formatPolicy));
app.use("/buildArtifact", express.Router({ mergeParams: true }).post("/", buildArtifact));
app.use("/enrichSchedule", express.Router({ mergeParams: true }).post("/", enrichSchedule));
app.use("/enrichSnapshot", express.Router({ mergeParams: true }).post("/", enrichSnapshot));
app.use("/compactCheckpoint", express.Router({ mergeParams: true }).post("/", compactCheckpoint));
app.use("/buildRoster", express.Router({ mergeParams: true }).post("/", buildRoster));

app.listen(3000, "0.0.0.0");
