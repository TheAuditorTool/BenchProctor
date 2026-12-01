const express = require("express");
const session = require("express-session");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const registerEnvironment = require("./environment_register").registerEnvironment;
const collectThreshold = require("./collect_threshold").collectThreshold;
const loadArtifact = require("./load_artifact").loadArtifact;
const annotateCanary = require("./annotate_canary").annotateCanary;
const auditCheckpoint = require("./audit_checkpoint").auditCheckpoint;
const auditSchedule = require("./audit_schedule").auditSchedule;
const publishReceipt = require("./publish_receipt").publishReceipt;
const fetchRecord = require("./fetch_record").fetchRecord;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/registerEnvironment", registerEnvironment);
app.post("/collectThreshold", collectThreshold);
app.post("/loadArtifact", loadArtifact);
app.post("/annotateCanary", annotateCanary);
app.post("/auditCheckpoint", auditCheckpoint);
app.post("/auditSchedule", auditSchedule);
app.post("/publishReceipt", publishReceipt);
app.post("/fetchRecord", fetchRecord);

app.listen(3000, "0.0.0.0");
