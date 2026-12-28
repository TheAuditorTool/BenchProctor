const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const purgeCdn = require("./cdn_purge").purgeCdn;
const enrichProfile = require("./enrich_profile").enrichProfile;
const auditBundle = require("./audit_bundle").auditBundle;
const resolveDigest = require("./resolve_digest").resolveDigest;
const fetchHeader = require("./fetch_header").fetchHeader;
const fetchCaption = require("./fetch_caption").fetchCaption;
const publishAsset = require("./publish_asset").publishAsset;
const compactRoster = require("./compact_roster").compactRoster;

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
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/purgeCdn", handler: purgeCdn },
  { path: "/enrichProfile", handler: enrichProfile },
  { path: "/auditBundle", handler: auditBundle },
  { path: "/resolveDigest", handler: resolveDigest },
  { path: "/fetchHeader", handler: fetchHeader },
  { path: "/fetchCaption", handler: fetchCaption },
  { path: "/publishAsset", handler: publishAsset },
  { path: "/compactRoster", handler: compactRoster },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
