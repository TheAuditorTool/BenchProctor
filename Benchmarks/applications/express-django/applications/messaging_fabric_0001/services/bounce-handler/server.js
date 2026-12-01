const express = require("express");
const session = require("express-session");
const multer = require("multer");

const recordBounce = require("./bounce_record").recordBounce;
const resolveRoster = require("./resolve_roster").resolveRoster;
const exportReceipt = require("./export_receipt").exportReceipt;
const collectProfile = require("./collect_profile").collectProfile;
const mergeChannel = require("./merge_channel").mergeChannel;
const reconcileWindow = require("./reconcile_window").reconcileWindow;
const validateWindow = require("./validate_window").validateWindow;
const compactReceipt = require("./compact_receipt").compactReceipt;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/recordBounce", recordBounce);
app.post("/resolveRoster", resolveRoster);
app.post("/exportReceipt", exportReceipt);
app.post("/collectProfile", collectProfile);
app.post("/mergeChannel", mergeChannel);
app.post("/reconcileWindow", reconcileWindow);
app.post("/validateWindow", validateWindow);
app.post("/compactReceipt", compactReceipt);

app.listen(3000, "0.0.0.0");
