const express = require("express");
const session = require("express-session");

const runSettlement = require("./settlement_batch").runSettlement;
const formatWindow = require("./format_window").formatWindow;
const pruneWindow = require("./prune_window").pruneWindow;
const formatDunning = require("./format_dunning").formatDunning;
const mergeHeader = require("./merge_header").mergeHeader;
const fetchCheckpoint = require("./fetch_checkpoint").fetchCheckpoint;
const summarizeManifest = require("./summarize_manifest").summarizeManifest;
const rotateProfile = require("./rotate_profile").rotateProfile;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/runSettlement", handler: runSettlement },
  { path: "/formatWindow", handler: formatWindow },
  { path: "/pruneWindow", handler: pruneWindow },
  { path: "/formatDunning", handler: formatDunning },
  { path: "/mergeHeader", handler: mergeHeader },
  { path: "/fetchCheckpoint", handler: fetchCheckpoint },
  { path: "/summarizeManifest", handler: summarizeManifest },
  { path: "/rotateProfile", handler: rotateProfile },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
