const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const routeTicket = require("./ticket_route").routeTicket;
const compactCheckpoint = require("./compact_checkpoint").compactCheckpoint;
const resolveRoster = require("./resolve_roster").resolveRoster;
const mergeMacro = require("./merge_macro").mergeMacro;
const auditRoster = require("./audit_roster").auditRoster;
const normalizeConfig = require("./normalize_config").normalizeConfig;
const archiveReceipt = require("./archive_receipt").archiveReceipt;
const summarizeLedger = require("./summarize_ledger").summarizeLedger;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/routeTicket", express.Router({ mergeParams: true }).post("/", routeTicket));
app.use("/compactCheckpoint", express.Router({ mergeParams: true }).post("/", compactCheckpoint));
app.use("/resolveRoster", express.Router({ mergeParams: true }).post("/", resolveRoster));
app.use("/mergeMacro", express.Router({ mergeParams: true }).post("/", mergeMacro));
app.use("/auditRoster", express.Router({ mergeParams: true }).post("/", auditRoster));
app.use("/normalizeConfig", express.Router({ mergeParams: true }).post("/", normalizeConfig));
app.use("/archiveReceipt", express.Router({ mergeParams: true }).post("/", archiveReceipt));
app.use("/summarizeLedger", express.Router({ mergeParams: true }).post("/", summarizeLedger));

app.listen(3000, "0.0.0.0");
