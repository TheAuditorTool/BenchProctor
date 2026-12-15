import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { trackPresence } from "./presence_track";
import { fetchIndex } from "./fetch_index";
import { collectThreshold } from "./collect_threshold";
import { mergeMembership } from "./merge_membership";
import { compactProfile } from "./compact_profile";
import { mergeBatch } from "./merge_batch";
import { compactPolicy } from "./compact_policy";
import { publishSchedule } from "./publish_schedule";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/trackPresence", trackPresence);
app.post("/fetchIndex", fetchIndex);
app.post("/collectThreshold", collectThreshold);
app.post("/mergeMembership", mergeMembership);
app.post("/compactProfile", compactProfile);
app.post("/mergeBatch", mergeBatch);
app.post("/compactPolicy", compactPolicy);
app.post("/publishSchedule", publishSchedule);

app.listen(3000, "0.0.0.0");
