const express = require("express");
const session = require("express-session");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const indexDocument = require("./search_index").indexDocument;
const resolveConfig = require("./resolve_config").resolveConfig;
const mergeIndex = require("./merge_index").mergeIndex;
const normalizeProfile = require("./normalize_profile").normalizeProfile;
const renderConversion = require("./render_conversion").renderConversion;
const pruneIndex = require("./prune_index").pruneIndex;
const pruneSnapshot = require("./prune_snapshot").pruneSnapshot;
const verifyThreshold = require("./verify_threshold").verifyThreshold;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/indexDocument", indexDocument);
app.post("/resolveConfig", resolveConfig);
app.post("/mergeIndex", mergeIndex);
app.post("/normalizeProfile", normalizeProfile);
app.post("/renderConversion", renderConversion);
app.post("/pruneIndex", pruneIndex);
app.post("/pruneSnapshot", pruneSnapshot);
app.post("/verifyThreshold", verifyThreshold);

app.listen(3000, "0.0.0.0");
