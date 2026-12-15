const express = require("express");
const session = require("express-session");
const multer = require("multer");

const uploadAsset = require("./asset_upload").uploadAsset;
const validateThreshold = require("./validate_threshold").validateThreshold;
const collectBundle = require("./collect_bundle").collectBundle;
const loadRecord = require("./load_record").loadRecord;
const compactWindow = require("./compact_window").compactWindow;
const rotatePolicy = require("./rotate_policy").rotatePolicy;
const buildProfile = require("./build_profile").buildProfile;
const validateBundle = require("./validate_bundle").validateBundle;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/uploadAsset", route(uploadAsset));
app.post("/validateThreshold", route(validateThreshold));
app.post("/collectBundle", route(collectBundle));
app.post("/loadRecord", route(loadRecord));
app.post("/compactWindow", route(compactWindow));
app.post("/rotatePolicy", route(rotatePolicy));
app.post("/buildProfile", route(buildProfile));
app.post("/validateBundle", route(validateBundle));

app.listen(3000, "0.0.0.0");
