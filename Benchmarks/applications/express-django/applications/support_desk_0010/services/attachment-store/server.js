const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const storeAttachment = require("./attachment_store").storeAttachment;
const archiveIndex = require("./archive_index").archiveIndex;
const fetchProfile = require("./fetch_profile").fetchProfile;
const validateBundle = require("./validate_bundle").validateBundle;
const rotateBatch = require("./rotate_batch").rotateBatch;
const prunePolicy = require("./prune_policy").prunePolicy;
const publishSchedule = require("./publish_schedule").publishSchedule;
const validateCheckpoint = require("./validate_checkpoint").validateCheckpoint;

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/storeAttachment", express.Router({ mergeParams: true }).post("/", storeAttachment));
app.use("/archiveIndex", express.Router({ mergeParams: true }).post("/", archiveIndex));
app.use("/fetchProfile", express.Router({ mergeParams: true }).post("/", fetchProfile));
app.use("/validateBundle", express.Router({ mergeParams: true }).post("/", validateBundle));
app.use("/rotateBatch", express.Router({ mergeParams: true }).post("/", rotateBatch));
app.use("/prunePolicy", express.Router({ mergeParams: true }).post("/", prunePolicy));
app.use("/publishSchedule", express.Router({ mergeParams: true }).post("/", publishSchedule));
app.use("/validateCheckpoint", express.Router({ mergeParams: true }).post("/", validateCheckpoint));

app.listen(3000, "0.0.0.0");
