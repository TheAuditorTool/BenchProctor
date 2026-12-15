const express = require("express");
const session = require("express-session");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const raiseEscalation = require("./escalation_raise").raiseEscalation;
const mergeIndex = require("./merge_index").mergeIndex;
const fetchHeader = require("./fetch_header").fetchHeader;
const compactPolicy = require("./compact_policy").compactPolicy;
const publishReceipt = require("./publish_receipt").publishReceipt;
const collectCheckpoint = require("./collect_checkpoint").collectCheckpoint;
const verifyProfile = require("./verify_profile").verifyProfile;
const enrichSurvey = require("./enrich_survey").enrichSurvey;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/raiseEscalation", express.Router({ mergeParams: true }).post("/", route(raiseEscalation)));
app.use("/mergeIndex", express.Router({ mergeParams: true }).post("/", route(mergeIndex)));
app.use("/fetchHeader", express.Router({ mergeParams: true }).post("/", route(fetchHeader)));
app.use("/compactPolicy", express.Router({ mergeParams: true }).post("/", route(compactPolicy)));
app.use("/publishReceipt/:id", express.Router({ mergeParams: true }).post("/", route(publishReceipt)));
app.use("/collectCheckpoint", express.Router({ mergeParams: true }).post("/", route(collectCheckpoint)));
app.use("/verifyProfile", express.Router({ mergeParams: true }).post("/", route(verifyProfile)));
app.use("/enrichSurvey", express.Router({ mergeParams: true }).post("/", route(enrichSurvey)));

app.listen(3000, "0.0.0.0");
