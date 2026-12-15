import express, { Request, Response } from "express";
import session from "express-session";

import { provisionChannel } from "./channel_provision";
import { rotateSnapshot } from "./rotate_snapshot";
import { summarizeThreshold } from "./summarize_threshold";
import { fetchBundle } from "./fetch_bundle";
import { summarizeRecord } from "./summarize_record";
import { enrichHeader } from "./enrich_header";
import { annotateLedger } from "./annotate_ledger";
import { fetchSchedule } from "./fetch_schedule";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/provisionChannel", provisionChannel);
app.post("/rotateSnapshot", rotateSnapshot);
app.post("/summarizeThreshold", summarizeThreshold);
app.post("/fetchBundle", fetchBundle);
app.post("/summarizeRecord", summarizeRecord);
app.post("/enrichHeader/:id", enrichHeader);
app.post("/annotateLedger", annotateLedger);
app.post("/fetchSchedule", fetchSchedule);

app.listen(3000, "0.0.0.0");
