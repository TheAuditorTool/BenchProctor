const express = require("express");
const session = require("express-session");
const multer = require("multer");

const syncWatchlist = require("./watchlist_sync").syncWatchlist;
const reconcileSchedule = require("./reconcile_schedule").reconcileSchedule;
const fetchBundle = require("./fetch_bundle").fetchBundle;
const buildPolicy = require("./build_policy").buildPolicy;
const fetchIndex = require("./fetch_index").fetchIndex;
const auditIndex = require("./audit_index").auditIndex;
const collectRule = require("./collect_rule").collectRule;
const pruneHeader = require("./prune_header").pruneHeader;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/syncWatchlist", route(syncWatchlist));
app.post("/reconcileSchedule", route(reconcileSchedule));
app.post("/fetchBundle", route(fetchBundle));
app.post("/buildPolicy", route(buildPolicy));
app.post("/fetchIndex", route(fetchIndex));
app.post("/auditIndex", route(auditIndex));
app.post("/collectRule", route(collectRule));
app.post("/pruneHeader", route(pruneHeader));

app.listen(3000, "0.0.0.0");
