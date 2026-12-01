const express = require("express");
const session = require("express-session");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const extractCaption = require("./caption_extract").extractCaption;
const fetchAsset = require("./fetch_asset").fetchAsset;
const resolveCheckpoint = require("./resolve_checkpoint").resolveCheckpoint;
const publishSchedule = require("./publish_schedule").publishSchedule;
const loadReport = require("./load_report").loadReport;
const annotateBatch = require("./annotate_batch").annotateBatch;
const auditLedger = require("./audit_ledger").auditLedger;
const compactProfile = require("./compact_profile").compactProfile;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/extractCaption", extractCaption);
app.post("/fetchAsset", fetchAsset);
app.post("/resolveCheckpoint", resolveCheckpoint);
app.post("/publishSchedule", publishSchedule);
app.post("/loadReport", loadReport);
app.post("/annotateBatch/:id", annotateBatch);
app.post("/auditLedger", auditLedger);
app.post("/compactProfile", compactProfile);

app.listen(3000, "0.0.0.0");
