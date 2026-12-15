import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { storeAttachment } from "./attachment_store";
import { archiveIndex } from "./archive_index";
import { fetchProfile } from "./fetch_profile";
import { validateBundle } from "./validate_bundle";
import { rotateBatch } from "./rotate_batch";
import { prunePolicy } from "./prune_policy";
import { publishSchedule } from "./publish_schedule";
import { validateCheckpoint } from "./validate_checkpoint";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/storeAttachment", express.Router({ mergeParams: true }).post("/", storeAttachment));
app.use("/archiveIndex", express.Router({ mergeParams: true }).post("/", archiveIndex));
app.use("/fetchProfile", express.Router({ mergeParams: true }).post("/", fetchProfile));
app.use("/validateBundle", express.Router({ mergeParams: true }).post("/", validateBundle));
app.use("/rotateBatch", express.Router({ mergeParams: true }).post("/", rotateBatch));
app.use("/prunePolicy/:id", express.Router({ mergeParams: true }).post("/", prunePolicy));
app.use("/publishSchedule/:id", express.Router({ mergeParams: true }).post("/", publishSchedule));
app.use("/validateCheckpoint", express.Router({ mergeParams: true }).post("/", validateCheckpoint));

app.listen(3000, "0.0.0.0");
