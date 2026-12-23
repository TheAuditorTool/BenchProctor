const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const createLabel = require("./label_create").createLabel;
const mergeCheckpoint = require("./merge_checkpoint").mergeCheckpoint;
const compactReceipt = require("./compact_receipt").compactReceipt;
const auditCarrier = require("./audit_carrier").auditCarrier;
const loadShipment = require("./load_shipment").loadShipment;
const buildThreshold = require("./build_threshold").buildThreshold;
const pruneCarrier = require("./prune_carrier").pruneCarrier;
const publishConfig = require("./publish_config").publishConfig;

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
app.use("/createLabel", express.Router({ mergeParams: true }).post("/", route(createLabel)));
app.use("/mergeCheckpoint", express.Router({ mergeParams: true }).post("/", route(mergeCheckpoint)));
app.use("/compactReceipt", express.Router({ mergeParams: true }).post("/", route(compactReceipt)));
app.use("/auditCarrier", express.Router({ mergeParams: true }).post("/", route(auditCarrier)));
app.use("/loadShipment", express.Router({ mergeParams: true }).post("/", route(loadShipment)));
app.use("/buildThreshold", express.Router({ mergeParams: true }).post("/", route(buildThreshold)));
app.use("/pruneCarrier", express.Router({ mergeParams: true }).post("/", route(pruneCarrier)));
app.use("/publishConfig", express.Router({ mergeParams: true }).post("/", route(publishConfig)));

app.listen(3000, "0.0.0.0");
