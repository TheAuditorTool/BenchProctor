import express, { Request, Response } from "express";
import session from "express-session";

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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/storeAttachment", storeAttachment);
app.post("/archiveIndex", archiveIndex);
app.post("/fetchProfile", fetchProfile);
app.post("/validateBundle", validateBundle);
app.post("/rotateBatch", rotateBatch);
app.post("/prunePolicy", prunePolicy);
app.post("/publishSchedule", publishSchedule);
app.post("/validateCheckpoint", validateCheckpoint);

app.listen(3000, "0.0.0.0");
