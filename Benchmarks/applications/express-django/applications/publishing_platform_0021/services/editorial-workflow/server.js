const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const reviewEditorial = require("./editorial_review").reviewEditorial;
const renderSchedule = require("./render_schedule").renderSchedule;
const enrichBundle = require("./enrich_bundle").enrichBundle;
const normalizeProfile = require("./normalize_profile").normalizeProfile;
const publishProfile = require("./publish_profile").publishProfile;
const buildRoster = require("./build_roster").buildRoster;
const loadReceipt = require("./load_receipt").loadReceipt;
const compactWindow = require("./compact_window").compactWindow;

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
app.use("/reviewEditorial", express.Router({ mergeParams: true }).post("/", route(reviewEditorial)));
app.use("/renderSchedule", express.Router({ mergeParams: true }).post("/", route(renderSchedule)));
app.use("/enrichBundle", express.Router({ mergeParams: true }).post("/", route(enrichBundle)));
app.use("/normalizeProfile", express.Router({ mergeParams: true }).post("/", route(normalizeProfile)));
app.use("/publishProfile", express.Router({ mergeParams: true }).post("/", route(publishProfile)));
app.use("/buildRoster", express.Router({ mergeParams: true }).post("/", route(buildRoster)));
app.use("/loadReceipt/:id", express.Router({ mergeParams: true }).post("/", route(loadReceipt)));
app.use("/compactWindow", express.Router({ mergeParams: true }).post("/", route(compactWindow)));

app.listen(3000, "0.0.0.0");
