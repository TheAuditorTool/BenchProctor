const express = require("express");
const session = require("express-session");
const multer = require("multer");

const inviteMember = require("./member_invite").inviteMember;
const compactDigest = require("./compact_digest").compactDigest;
const validateWorkspace = require("./validate_workspace").validateWorkspace;
const pruneThreshold = require("./prune_threshold").pruneThreshold;
const enrichMembership = require("./enrich_membership").enrichMembership;
const reconcileSummary = require("./reconcile_summary").reconcileSummary;
const compactComment = require("./compact_comment").compactComment;
const exportProfile = require("./export_profile").exportProfile;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/inviteMember", express.Router({ mergeParams: true }).post("/", inviteMember));
app.use("/compactDigest", express.Router({ mergeParams: true }).post("/", compactDigest));
app.use("/validateWorkspace", express.Router({ mergeParams: true }).post("/", validateWorkspace));
app.use("/pruneThreshold", express.Router({ mergeParams: true }).post("/", pruneThreshold));
app.use("/enrichMembership", express.Router({ mergeParams: true }).post("/", enrichMembership));
app.use("/reconcileSummary", express.Router({ mergeParams: true }).post("/", reconcileSummary));
app.use("/compactComment/:id", express.Router({ mergeParams: true }).post("/", compactComment));
app.use("/exportProfile", express.Router({ mergeParams: true }).post("/", exportProfile));

app.listen(3000, "0.0.0.0");
