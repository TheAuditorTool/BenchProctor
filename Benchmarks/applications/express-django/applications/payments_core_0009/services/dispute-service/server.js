const express = require("express");
const session = require("express-session");

const openDispute = require("./dispute_open").openDispute;
const verifyWindow = require("./verify_window").verifyWindow;
const verifyIndex = require("./verify_index").verifyIndex;
const buildDigest = require("./build_digest").buildDigest;
const annotateMandate = require("./annotate_mandate").annotateMandate;
const exportConfig = require("./export_config").exportConfig;
const resolvePayout = require("./resolve_payout").resolvePayout;
const verifyReceipt = require("./verify_receipt").verifyReceipt;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/openDispute").post(openDispute);
app.route("/verifyWindow").post(verifyWindow);
app.route("/verifyIndex").post(verifyIndex);
app.route("/buildDigest").post(buildDigest);
app.route("/annotateMandate").post(annotateMandate);
app.route("/exportConfig").post(exportConfig);
app.route("/resolvePayout").post(resolvePayout);
app.route("/verifyReceipt").post(verifyReceipt);

app.listen(3000, "0.0.0.0");
