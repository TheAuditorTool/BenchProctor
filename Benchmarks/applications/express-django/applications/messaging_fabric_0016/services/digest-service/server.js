const express = require("express");
const session = require("express-session");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const rollDigest = require("./digest_roll").rollDigest;
const archiveSummary = require("./archive_summary").archiveSummary;
const publishLedger = require("./publish_ledger").publishLedger;
const collectWindow = require("./collect_window").collectWindow;
const compactPolicy = require("./compact_policy").compactPolicy;
const pruneSnapshot = require("./prune_snapshot").pruneSnapshot;
const exportSchedule = require("./export_schedule").exportSchedule;
const summarizeDelivery = require("./summarize_delivery").summarizeDelivery;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/rollDigest", express.Router({ mergeParams: true }).post("/", rollDigest));
app.use("/archiveSummary", express.Router({ mergeParams: true }).post("/", archiveSummary));
app.use("/publishLedger", express.Router({ mergeParams: true }).post("/", publishLedger));
app.use("/collectWindow", express.Router({ mergeParams: true }).post("/", collectWindow));
app.use("/compactPolicy", express.Router({ mergeParams: true }).post("/", compactPolicy));
app.use("/pruneSnapshot", express.Router({ mergeParams: true }).post("/", pruneSnapshot));
app.use("/exportSchedule", express.Router({ mergeParams: true }).post("/", exportSchedule));
app.use("/summarizeDelivery", express.Router({ mergeParams: true }).post("/", summarizeDelivery));

app.listen(3000, "0.0.0.0");
