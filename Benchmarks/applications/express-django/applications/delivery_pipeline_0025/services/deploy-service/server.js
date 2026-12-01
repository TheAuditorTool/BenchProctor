const express = require("express");
const session = require("express-session");

const runDeploy = require("./deploy_run").runDeploy;
const pruneRelease = require("./prune_release").pruneRelease;
const verifyReceipt = require("./verify_receipt").verifyReceipt;
const resolveCheckpoint = require("./resolve_checkpoint").resolveCheckpoint;
const verifyCanary = require("./verify_canary").verifyCanary;
const fetchManifest = require("./fetch_manifest").fetchManifest;
const buildCanary = require("./build_canary").buildCanary;
const annotatePolicy = require("./annotate_policy").annotatePolicy;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/runDeploy", runDeploy);
app.post("/pruneRelease", pruneRelease);
app.post("/verifyReceipt", verifyReceipt);
app.post("/resolveCheckpoint", resolveCheckpoint);
app.post("/verifyCanary", verifyCanary);
app.post("/fetchManifest", fetchManifest);
app.post("/buildCanary", buildCanary);
app.post("/annotatePolicy", annotatePolicy);

app.listen(3000, "0.0.0.0");
