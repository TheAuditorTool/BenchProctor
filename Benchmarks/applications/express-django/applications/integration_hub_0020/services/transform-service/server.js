const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");

const transformPayload = require("./payload_transform").transformPayload;
const normalizeHeader = require("./normalize_header").normalizeHeader;
const renderPartner = require("./render_partner").renderPartner;
const renderPolicy = require("./render_policy").renderPolicy;
const resolveCheckpoint = require("./resolve_checkpoint").resolveCheckpoint;
const collectProfile = require("./collect_profile").collectProfile;
const resolveProfile = require("./resolve_profile").resolveProfile;
const annotateReceipt = require("./annotate_receipt").annotateReceipt;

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
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/transformPayload", express.Router({ mergeParams: true }).post("/", route(transformPayload)));
app.use("/normalizeHeader", express.Router({ mergeParams: true }).post("/", route(normalizeHeader)));
app.use("/renderPartner", express.Router({ mergeParams: true }).post("/", route(renderPartner)));
app.use("/renderPolicy", express.Router({ mergeParams: true }).post("/", route(renderPolicy)));
app.use("/resolveCheckpoint", express.Router({ mergeParams: true }).post("/", route(resolveCheckpoint)));
app.use("/collectProfile", express.Router({ mergeParams: true }).post("/", route(collectProfile)));
app.use("/resolveProfile", express.Router({ mergeParams: true }).post("/", route(resolveProfile)));
app.use("/annotateReceipt", express.Router({ mergeParams: true }).post("/", route(annotateReceipt)));

app.listen(3000, "0.0.0.0");
