const express = require("express");
const session = require("express-session");

const dispatchCarrier = require("./carrier_dispatch").dispatchCarrier;
const resolveRecord = require("./resolve_record").resolveRecord;
const renderIndex = require("./render_index").renderIndex;
const rotateSchedule = require("./rotate_schedule").rotateSchedule;
const reconcileBundle = require("./reconcile_bundle").reconcileBundle;
const formatDigest = require("./format_digest").formatDigest;
const collectHeader = require("./collect_header").collectHeader;
const summarizeBundle = require("./summarize_bundle").summarizeBundle;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/dispatchCarrier").post(dispatchCarrier);
app.route("/resolveRecord").post(resolveRecord);
app.route("/renderIndex").post(renderIndex);
app.route("/rotateSchedule").post(rotateSchedule);
app.route("/reconcileBundle").post(reconcileBundle);
app.route("/formatDigest").post(formatDigest);
app.route("/collectHeader").post(collectHeader);
app.route("/summarizeBundle").post(summarizeBundle);

app.listen(3000, "0.0.0.0");
