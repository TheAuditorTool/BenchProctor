const express = require("express");
const session = require("express-session");
const multer = require("multer");

const appendAudit = require("./audit_append").appendAudit;
const pruneProfile = require("./prune_profile").pruneProfile;
const loadManifest = require("./load_manifest").loadManifest;
const publishTenant = require("./publish_tenant").publishTenant;
const loadPolicy = require("./load_policy").loadPolicy;
const buildWindow = require("./build_window").buildWindow;
const fetchPolicy = require("./fetch_policy").fetchPolicy;
const mergeQuota = require("./merge_quota").mergeQuota;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/appendAudit", express.Router({ mergeParams: true }).post("/", appendAudit));
app.use("/pruneProfile", express.Router({ mergeParams: true }).post("/", pruneProfile));
app.use("/loadManifest", express.Router({ mergeParams: true }).post("/", loadManifest));
app.use("/publishTenant", express.Router({ mergeParams: true }).post("/", publishTenant));
app.use("/loadPolicy", express.Router({ mergeParams: true }).post("/", loadPolicy));
app.use("/buildWindow", express.Router({ mergeParams: true }).post("/", buildWindow));
app.use("/fetchPolicy", express.Router({ mergeParams: true }).post("/", fetchPolicy));
app.use("/mergeQuota", express.Router({ mergeParams: true }).post("/", mergeQuota));

app.listen(3000, "0.0.0.0");
