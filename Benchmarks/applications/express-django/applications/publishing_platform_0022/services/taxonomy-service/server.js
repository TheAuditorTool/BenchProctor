const express = require("express");
const session = require("express-session");

const tagTaxonomy = require("./taxonomy_tag").tagTaxonomy;
const buildProfile = require("./build_profile").buildProfile;
const rotateTaxonomy = require("./rotate_taxonomy").rotateTaxonomy;
const buildManifest = require("./build_manifest").buildManifest;
const publishBundle = require("./publish_bundle").publishBundle;
const normalizeRecord = require("./normalize_record").normalizeRecord;
const verifyArticle = require("./verify_article").verifyArticle;
const exportProfile = require("./export_profile").exportProfile;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/tagTaxonomy", route(tagTaxonomy));
app.post("/buildProfile", route(buildProfile));
app.post("/rotateTaxonomy", route(rotateTaxonomy));
app.post("/buildManifest/:id", route(buildManifest));
app.post("/publishBundle", route(publishBundle));
app.post("/normalizeRecord", route(normalizeRecord));
app.post("/verifyArticle", route(verifyArticle));
app.post("/exportProfile", route(exportProfile));

app.listen(3000, "0.0.0.0");
