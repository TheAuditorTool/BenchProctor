const express = require("express");
const session = require("express-session");
const multer = require("multer");

const scheduleJob = require("./job_schedule").scheduleJob;
const validateBatch = require("./validate_batch").validateBatch;
const exportManifest = require("./export_manifest").exportManifest;
const auditSnapshot = require("./audit_snapshot").auditSnapshot;
const renderHeader = require("./render_header").renderHeader;
const enrichTenant = require("./enrich_tenant").enrichTenant;
const fetchCheckpoint = require("./fetch_checkpoint").fetchCheckpoint;
const publishProfile = require("./publish_profile").publishProfile;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/scheduleJob", express.Router({ mergeParams: true }).post("/", route(scheduleJob)));
app.use("/validateBatch", express.Router({ mergeParams: true }).post("/", route(validateBatch)));
app.use("/exportManifest", express.Router({ mergeParams: true }).post("/", route(exportManifest)));
app.use("/auditSnapshot", express.Router({ mergeParams: true }).post("/", route(auditSnapshot)));
app.use("/renderHeader", express.Router({ mergeParams: true }).post("/", route(renderHeader)));
app.use("/enrichTenant", express.Router({ mergeParams: true }).post("/", route(enrichTenant)));
app.use("/fetchCheckpoint", express.Router({ mergeParams: true }).post("/", route(fetchCheckpoint)));
app.use("/publishProfile", express.Router({ mergeParams: true }).post("/", route(publishProfile)));

app.listen(3000, "0.0.0.0");
