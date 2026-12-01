const express = require("express");
const session = require("express-session");
const multer = require("multer");

const checkSla = require("./sla_check").checkSla;
const resolveEscalation = require("./resolve_escalation").resolveEscalation;
const auditReceipt = require("./audit_receipt").auditReceipt;
const loadReceipt = require("./load_receipt").loadReceipt;
const buildManifest = require("./build_manifest").buildManifest;
const normalizeMacro = require("./normalize_macro").normalizeMacro;
const exportBundle = require("./export_bundle").exportBundle;
const mergeBundle = require("./merge_bundle").mergeBundle;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/checkSla", route(checkSla));
app.post("/resolveEscalation", route(resolveEscalation));
app.post("/auditReceipt", route(auditReceipt));
app.post("/loadReceipt", route(loadReceipt));
app.post("/buildManifest", route(buildManifest));
app.post("/normalizeMacro", route(normalizeMacro));
app.post("/exportBundle", route(exportBundle));
app.post("/mergeBundle", route(mergeBundle));

app.listen(3000, "0.0.0.0");
