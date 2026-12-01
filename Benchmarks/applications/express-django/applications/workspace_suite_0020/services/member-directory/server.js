const express = require("express");
const session = require("express-session");

const inviteMember = require("./member_invite").inviteMember;
const rotateWindow = require("./rotate_window").rotateWindow;
const reconcileRoster = require("./reconcile_roster").reconcileRoster;
const reconcileProfile = require("./reconcile_profile").reconcileProfile;
const auditWorkspace = require("./audit_workspace").auditWorkspace;
const exportDigest = require("./export_digest").exportDigest;
const rotateMembership = require("./rotate_membership").rotateMembership;
const buildCheckpoint = require("./build_checkpoint").buildCheckpoint;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/inviteMember", inviteMember);
app.post("/rotateWindow", rotateWindow);
app.post("/reconcileRoster", reconcileRoster);
app.post("/reconcileProfile", reconcileProfile);
app.post("/auditWorkspace", auditWorkspace);
app.post("/exportDigest", exportDigest);
app.post("/rotateMembership", rotateMembership);
app.post("/buildCheckpoint", buildCheckpoint);

app.listen(3000, "0.0.0.0");
