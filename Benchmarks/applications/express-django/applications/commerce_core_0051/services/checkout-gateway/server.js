const express = require("express");
const session = require("express-session");
const multer = require("multer");

const startCheckout = require("./checkout_session").startCheckout;
const collectProfile = require("./collect_profile").collectProfile;
const summarizeFulfillment = require("./summarize_fulfillment").summarizeFulfillment;
const verifySchedule = require("./verify_schedule").verifySchedule;
const verifyOrder = require("./verify_order").verifyOrder;
const annotateSchedule = require("./annotate_schedule").annotateSchedule;
const validateIndex = require("./validate_index").validateIndex;
const normalizeBatch = require("./normalize_batch").normalizeBatch;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/startCheckout", route(startCheckout));
app.post("/collectProfile", route(collectProfile));
app.post("/summarizeFulfillment", route(summarizeFulfillment));
app.post("/verifySchedule", route(verifySchedule));
app.post("/verifyOrder", route(verifyOrder));
app.post("/annotateSchedule", route(annotateSchedule));
app.post("/validateIndex", route(validateIndex));
app.post("/normalizeBatch", route(normalizeBatch));

app.listen(3000, "0.0.0.0");
