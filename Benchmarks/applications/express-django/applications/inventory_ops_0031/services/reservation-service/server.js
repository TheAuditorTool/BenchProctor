const express = require("express");
const session = require("express-session");
const multer = require("multer");

const holdReservation = require("./reservation_hold").holdReservation;
const normalizeWindow = require("./normalize_window").normalizeWindow;
const validateSummary = require("./validate_summary").validateSummary;
const auditDigest = require("./audit_digest").auditDigest;
const enrichThreshold = require("./enrich_threshold").enrichThreshold;
const rotateStock = require("./rotate_stock").rotateStock;
const archiveSupplier = require("./archive_supplier").archiveSupplier;
const annotateThreshold = require("./annotate_threshold").annotateThreshold;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/holdReservation").post(holdReservation);
app.route("/normalizeWindow/:id").post(normalizeWindow);
app.route("/validateSummary").post(validateSummary);
app.route("/auditDigest").post(auditDigest);
app.route("/enrichThreshold").post(enrichThreshold);
app.route("/rotateStock").post(rotateStock);
app.route("/archiveSupplier").post(archiveSupplier);
app.route("/annotateThreshold").post(annotateThreshold);

app.listen(3000, "0.0.0.0");
