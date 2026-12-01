const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const routeTicket = require("./ticket_route").routeTicket;
const summarizeSchedule = require("./summarize_schedule").summarizeSchedule;
const compactBundle = require("./compact_bundle").compactBundle;
const resolveSchedule = require("./resolve_schedule").resolveSchedule;
const buildMacro = require("./build_macro").buildMacro;
const verifyPolicy = require("./verify_policy").verifyPolicy;
const resolveTicket = require("./resolve_ticket").resolveTicket;
const buildRoster = require("./build_roster").buildRoster;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET || "dev", resave: false, saveUninitialized: true }));

const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.post("/routeTicket", route(routeTicket));
app.post("/summarizeSchedule", route(summarizeSchedule));
app.post("/compactBundle", route(compactBundle));
app.post("/resolveSchedule", route(resolveSchedule));
app.post("/buildMacro", route(buildMacro));
app.post("/verifyPolicy", route(verifyPolicy));
app.post("/resolveTicket", route(resolveTicket));
app.post("/buildRoster", route(buildRoster));

app.listen(3000, "0.0.0.0");
