const express = require("express");
const session = require("express-session");
const multer = require("multer");

const creditWallet = require("./wallet_credit").creditWallet;
const publishDigest = require("./publish_digest").publishDigest;
const auditDispute = require("./audit_dispute").auditDispute;
const renderSchedule = require("./render_schedule").renderSchedule;
const publishMandate = require("./publish_mandate").publishMandate;
const normalizeBatch = require("./normalize_batch").normalizeBatch;
const buildIndex = require("./build_index").buildIndex;
const compactIndex = require("./compact_index").compactIndex;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.route("/creditWallet").post(route(creditWallet));
app.route("/publishDigest").post(route(publishDigest));
app.route("/auditDispute").post(route(auditDispute));
app.route("/renderSchedule").post(route(renderSchedule));
app.route("/publishMandate").post(route(publishMandate));
app.route("/normalizeBatch").post(route(normalizeBatch));
app.route("/buildIndex").post(route(buildIndex));
app.route("/compactIndex").post(route(compactIndex));

app.listen(3000, "0.0.0.0");
