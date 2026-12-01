const express = require("express");
const session = require("express-session");
const multer = require("multer");

const evaluateFlag = require("./flag_evaluate").evaluateFlag;
const fetchBundle = require("./fetch_bundle").fetchBundle;
const resolveFlag = require("./resolve_flag").resolveFlag;
const reconcileRoster = require("./reconcile_roster").reconcileRoster;
const rotateWindow = require("./rotate_window").rotateWindow;
const normalizeLedger = require("./normalize_ledger").normalizeLedger;
const resolveRoster = require("./resolve_roster").resolveRoster;
const pruneManifest = require("./prune_manifest").pruneManifest;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/evaluateFlag", route(evaluateFlag));
app.post("/fetchBundle", route(fetchBundle));
app.post("/resolveFlag", route(resolveFlag));
app.post("/reconcileRoster", route(reconcileRoster));
app.post("/rotateWindow", route(rotateWindow));
app.post("/normalizeLedger", route(normalizeLedger));
app.post("/resolveRoster", route(resolveRoster));
app.post("/pruneManifest", route(pruneManifest));

app.listen(3000, "0.0.0.0");
