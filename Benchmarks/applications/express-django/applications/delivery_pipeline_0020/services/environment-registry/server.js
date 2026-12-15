const express = require("express");
const session = require("express-session");
const multer = require("multer");

const registerEnvironment = require("./environment_register").registerEnvironment;
const summarizeArtifact = require("./summarize_artifact").summarizeArtifact;
const archiveSnapshot = require("./archive_snapshot").archiveSnapshot;
const compactSummary = require("./compact_summary").compactSummary;
const resolveCheckpoint = require("./resolve_checkpoint").resolveCheckpoint;
const renderLedger = require("./render_ledger").renderLedger;
const summarizeManifest = require("./summarize_manifest").summarizeManifest;
const loadLedger = require("./load_ledger").loadLedger;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/registerEnvironment", handler: registerEnvironment },
  { path: "/summarizeArtifact", handler: summarizeArtifact },
  { path: "/archiveSnapshot", handler: archiveSnapshot },
  { path: "/compactSummary", handler: compactSummary },
  { path: "/resolveCheckpoint", handler: resolveCheckpoint },
  { path: "/renderLedger", handler: renderLedger },
  { path: "/summarizeManifest", handler: summarizeManifest },
  { path: "/loadLedger", handler: loadLedger },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
