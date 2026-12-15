const express = require("express");
const session = require("express-session");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const indexMetadata = require("./metadata_index").indexMetadata;
const verifyThreshold = require("./verify_threshold").verifyThreshold;
const rotateSnapshot = require("./rotate_snapshot").rotateSnapshot;
const exportWindow = require("./export_window").exportWindow;
const loadReport = require("./load_report").loadReport;
const exportProfile = require("./export_profile").exportProfile;
const fetchDigest = require("./fetch_digest").fetchDigest;
const resolveDigest = require("./resolve_digest").resolveDigest;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/indexMetadata", indexMetadata);
app.post("/verifyThreshold", verifyThreshold);
app.post("/rotateSnapshot", rotateSnapshot);
app.post("/exportWindow", exportWindow);
app.post("/loadReport", loadReport);
app.post("/exportProfile", exportProfile);
app.post("/fetchDigest", fetchDigest);
app.post("/resolveDigest", resolveDigest);

app.listen(3000, "0.0.0.0");
