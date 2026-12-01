const express = require("express");
const session = require("express-session");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const openWorkspace = require("./workspace_open").openWorkspace;
const rotateThreshold = require("./rotate_threshold").rotateThreshold;
const auditReceipt = require("./audit_receipt").auditReceipt;
const fetchDigest = require("./fetch_digest").fetchDigest;
const archiveDigest = require("./archive_digest").archiveDigest;
const rotateBundle = require("./rotate_bundle").rotateBundle;
const verifyComment = require("./verify_comment").verifyComment;
const reconcileThreshold = require("./reconcile_threshold").reconcileThreshold;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/openWorkspace", route(openWorkspace));
app.post("/rotateThreshold", route(rotateThreshold));
app.post("/auditReceipt", route(auditReceipt));
app.post("/fetchDigest", route(fetchDigest));
app.post("/archiveDigest", route(archiveDigest));
app.post("/rotateBundle", route(rotateBundle));
app.post("/verifyComment", route(verifyComment));
app.post("/reconcileThreshold", route(reconcileThreshold));

app.listen(3000, "0.0.0.0");
