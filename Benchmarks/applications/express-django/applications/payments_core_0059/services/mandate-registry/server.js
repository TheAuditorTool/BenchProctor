const express = require("express");
const session = require("express-session");
const multer = require("multer");

const registerMandate = require("./mandate_register").registerMandate;
const summarizeReport = require("./summarize_report").summarizeReport;
const buildProfile = require("./build_profile").buildProfile;
const archiveBundle = require("./archive_bundle").archiveBundle;
const annotateIndex = require("./annotate_index").annotateIndex;
const archiveReport = require("./archive_report").archiveReport;
const enrichWindow = require("./enrich_window").enrichWindow;
const annotateProfile = require("./annotate_profile").annotateProfile;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/registerMandate", route(registerMandate));
app.post("/summarizeReport", route(summarizeReport));
app.post("/buildProfile", route(buildProfile));
app.post("/archiveBundle", route(archiveBundle));
app.post("/annotateIndex", route(annotateIndex));
app.post("/archiveReport", route(archiveReport));
app.post("/enrichWindow", route(enrichWindow));
app.post("/annotateProfile", route(annotateProfile));

app.listen(3000, "0.0.0.0");
