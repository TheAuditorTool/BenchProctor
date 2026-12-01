const express = require("express");
const session = require("express-session");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const triggerRollback = require("./rollback_trigger").triggerRollback;
const loadWindow = require("./load_window").loadWindow;
const publishHeader = require("./publish_header").publishHeader;
const rotatePolicy = require("./rotate_policy").rotatePolicy;
const rotateCanary = require("./rotate_canary").rotateCanary;
const fetchThreshold = require("./fetch_threshold").fetchThreshold;
const exportWindow = require("./export_window").exportWindow;
const mergeLedger = require("./merge_ledger").mergeLedger;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/triggerRollback", route(triggerRollback));
app.post("/loadWindow", route(loadWindow));
app.post("/publishHeader", route(publishHeader));
app.post("/rotatePolicy", route(rotatePolicy));
app.post("/rotateCanary", route(rotateCanary));
app.post("/fetchThreshold", route(fetchThreshold));
app.post("/exportWindow", route(exportWindow));
app.post("/mergeLedger", route(mergeLedger));

app.listen(3000, "0.0.0.0");
