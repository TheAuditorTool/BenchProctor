const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const inviteMember = require("./member_invite").inviteMember;
const renderDocument = require("./render_document").renderDocument;
const exportProfile = require("./export_profile").exportProfile;
const renderIndex = require("./render_index").renderIndex;
const buildBundle = require("./build_bundle").buildBundle;
const pruneComment = require("./prune_comment").pruneComment;
const loadRecord = require("./load_record").loadRecord;
const enrichThreshold = require("./enrich_threshold").enrichThreshold;

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req, res, next) => {
  const site = req.get("Sec-Fetch-Site");
  const origin = req.get("Origin");
  const host = req.get("Host");
  const foreign = site ? site === "cross-site" : Boolean(origin) && origin !== `https://${host}` && origin !== `http://${host}`;
  if (foreign && req.method !== "GET" && req.method !== "HEAD") {
    res.status(403).json({ error: "cross-site request refused" });
    return;
  }
  next();
};

const app = express();
app.use(limiter);
app.use(sameSite);
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/inviteMember", route(inviteMember));
app.post("/renderDocument", route(renderDocument));
app.post("/exportProfile", route(exportProfile));
app.post("/renderIndex", route(renderIndex));
app.post("/buildBundle", route(buildBundle));
app.post("/pruneComment", route(pruneComment));
app.post("/loadRecord", route(loadRecord));
app.post("/enrichThreshold", route(enrichThreshold));

app.listen(3000, "0.0.0.0");
