const express = require("express");
const session = require("express-session");
const multer = require("multer");

const trackPresence = require("./presence_track").trackPresence;
const fetchIndex = require("./fetch_index").fetchIndex;
const collectThreshold = require("./collect_threshold").collectThreshold;
const mergeMembership = require("./merge_membership").mergeMembership;
const compactProfile = require("./compact_profile").compactProfile;
const mergeBatch = require("./merge_batch").mergeBatch;
const compactPolicy = require("./compact_policy").compactPolicy;
const publishSchedule = require("./publish_schedule").publishSchedule;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/trackPresence", handler: route(trackPresence) },
  { path: "/fetchIndex", handler: route(fetchIndex) },
  { path: "/collectThreshold", handler: route(collectThreshold) },
  { path: "/mergeMembership", handler: route(mergeMembership) },
  { path: "/compactProfile", handler: route(compactProfile) },
  { path: "/mergeBatch", handler: route(mergeBatch) },
  { path: "/compactPolicy", handler: route(compactPolicy) },
  { path: "/publishSchedule", handler: route(publishSchedule) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
