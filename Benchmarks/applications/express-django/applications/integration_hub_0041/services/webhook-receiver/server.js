const express = require("express");
const session = require("express-session");
const multer = require("multer");

const acceptWebhook = require("./webhook_accept").acceptWebhook;
const loadSchedule = require("./load_schedule").loadSchedule;
const pruneRecord = require("./prune_record").pruneRecord;
const validateThreshold = require("./validate_threshold").validateThreshold;
const compactManifest = require("./compact_manifest").compactManifest;
const validateDigest = require("./validate_digest").validateDigest;
const summarizeRecord = require("./summarize_record").summarizeRecord;
const renderWebhook = require("./render_webhook").renderWebhook;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/acceptWebhook", express.Router({ mergeParams: true }).post("/", route(acceptWebhook)));
app.use("/loadSchedule", express.Router({ mergeParams: true }).post("/", route(loadSchedule)));
app.use("/pruneRecord", express.Router({ mergeParams: true }).post("/", route(pruneRecord)));
app.use("/validateThreshold", express.Router({ mergeParams: true }).post("/", route(validateThreshold)));
app.use("/compactManifest", express.Router({ mergeParams: true }).post("/", route(compactManifest)));
app.use("/validateDigest", express.Router({ mergeParams: true }).post("/", route(validateDigest)));
app.use("/summarizeRecord", express.Router({ mergeParams: true }).post("/", route(summarizeRecord)));
app.use("/renderWebhook", express.Router({ mergeParams: true }).post("/", route(renderWebhook)));

app.listen(3000, "0.0.0.0");
