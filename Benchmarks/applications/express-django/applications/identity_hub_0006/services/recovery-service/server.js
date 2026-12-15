const express = require("express");
const session = require("express-session");

const startRecovery = require("./recovery_start").startRecovery;
const renderConsent = require("./render_consent").renderConsent;
const mergeConfig = require("./merge_config").mergeConfig;
const formatWindow = require("./format_window").formatWindow;
const renderHeader = require("./render_header").renderHeader;
const auditProfile = require("./audit_profile").auditProfile;
const publishReceipt = require("./publish_receipt").publishReceipt;
const prunePolicy = require("./prune_policy").prunePolicy;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/startRecovery", express.Router({ mergeParams: true }).post("/", startRecovery));
app.use("/renderConsent", express.Router({ mergeParams: true }).post("/", renderConsent));
app.use("/mergeConfig", express.Router({ mergeParams: true }).post("/", mergeConfig));
app.use("/formatWindow", express.Router({ mergeParams: true }).post("/", formatWindow));
app.use("/renderHeader", express.Router({ mergeParams: true }).post("/", renderHeader));
app.use("/auditProfile", express.Router({ mergeParams: true }).post("/", auditProfile));
app.use("/publishReceipt", express.Router({ mergeParams: true }).post("/", publishReceipt));
app.use("/prunePolicy", express.Router({ mergeParams: true }).post("/", prunePolicy));

app.listen(3000, "0.0.0.0");
