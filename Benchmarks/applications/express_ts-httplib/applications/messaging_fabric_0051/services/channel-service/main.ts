import express, { NextFunction, Request, Response } from "express";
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

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/provisionChannel", handler: route(provisionChannel) },
  { path: "/rotateSnapshot", handler: route(rotateSnapshot) },
  { path: "/summarizeThreshold", handler: route(summarizeThreshold) },
  { path: "/fetchBundle", handler: route(fetchBundle) },
  { path: "/summarizeRecord/:id", handler: route(summarizeRecord) },
  { path: "/enrichHeader", handler: route(enrichHeader) },
  { path: "/annotateLedger", handler: route(annotateLedger) },
  { path: "/fetchSchedule", handler: route(fetchSchedule) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
