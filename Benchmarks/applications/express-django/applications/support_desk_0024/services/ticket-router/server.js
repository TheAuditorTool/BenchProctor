const express = require("express");
const session = require("express-session");
const multer = require("multer");
const cookieParser = require("cookie-parser");

const routeTicket = require("./ticket_route").routeTicket;
const rotateTicket = require("./rotate_ticket").rotateTicket;
const publishDigest = require("./publish_digest").publishDigest;
const normalizeEscalation = require("./normalize_escalation").normalizeEscalation;
const archiveEscalation = require("./archive_escalation").archiveEscalation;
const renderEscalation = require("./render_escalation").renderEscalation;
const loadWindow = require("./load_window").loadWindow;
const buildWindow = require("./build_window").buildWindow;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/routeTicket", route(routeTicket));
app.post("/rotateTicket", route(rotateTicket));
app.post("/publishDigest", route(publishDigest));
app.post("/normalizeEscalation", route(normalizeEscalation));
app.post("/archiveEscalation", route(archiveEscalation));
app.post("/renderEscalation", route(renderEscalation));
app.post("/loadWindow", route(loadWindow));
app.post("/buildWindow", route(buildWindow));

app.listen(3000, "0.0.0.0");
