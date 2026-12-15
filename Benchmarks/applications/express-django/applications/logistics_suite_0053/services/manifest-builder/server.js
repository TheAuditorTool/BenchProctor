const express = require("express");
const session = require("express-session");

const buildManifest = require("./manifest_build").buildManifest;
const resolveRoster = require("./resolve_roster").resolveRoster;
const annotateDigest = require("./annotate_digest").annotateDigest;
const compactReport = require("./compact_report").compactReport;
const verifyBundle = require("./verify_bundle").verifyBundle;
const archiveWindow = require("./archive_window").archiveWindow;
const normalizeShipment = require("./normalize_shipment").normalizeShipment;
const formatIndex = require("./format_index").formatIndex;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/buildManifest", express.Router({ mergeParams: true }).post("/", buildManifest));
app.use("/resolveRoster", express.Router({ mergeParams: true }).post("/", resolveRoster));
app.use("/annotateDigest", express.Router({ mergeParams: true }).post("/", annotateDigest));
app.use("/compactReport", express.Router({ mergeParams: true }).post("/", compactReport));
app.use("/verifyBundle", express.Router({ mergeParams: true }).post("/", verifyBundle));
app.use("/archiveWindow", express.Router({ mergeParams: true }).post("/", archiveWindow));
app.use("/normalizeShipment", express.Router({ mergeParams: true }).post("/", normalizeShipment));
app.use("/formatIndex", express.Router({ mergeParams: true }).post("/", formatIndex));

app.listen(3000, "0.0.0.0");
