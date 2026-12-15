const express = require("express");
const session = require("express-session");

const transformPayload = require("./payload_transform").transformPayload;
const compactBundle = require("./compact_bundle").compactBundle;
const reconcileHeader = require("./reconcile_header").reconcileHeader;
const archiveProfile = require("./archive_profile").archiveProfile;
const exportConfig = require("./export_config").exportConfig;
const buildProfile = require("./build_profile").buildProfile;
const normalizeSchedule = require("./normalize_schedule").normalizeSchedule;
const buildIndex = require("./build_index").buildIndex;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/transformPayload").post(route(transformPayload));
app.route("/compactBundle").post(route(compactBundle));
app.route("/reconcileHeader").post(route(reconcileHeader));
app.route("/archiveProfile").post(route(archiveProfile));
app.route("/exportConfig").post(route(exportConfig));
app.route("/buildProfile").post(route(buildProfile));
app.route("/normalizeSchedule").post(route(normalizeSchedule));
app.route("/buildIndex").post(route(buildIndex));

app.listen(3000, "0.0.0.0");
