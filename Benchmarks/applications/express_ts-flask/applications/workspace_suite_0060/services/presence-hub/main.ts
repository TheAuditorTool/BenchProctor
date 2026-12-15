import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/trackPresence", handler: route(trackPresence) },
  { path: "/fetchIndex", handler: route(fetchIndex) },
  { path: "/collectThreshold", handler: route(collectThreshold) },
  { path: "/mergeMembership", handler: route(mergeMembership) },
  { path: "/compactProfile", handler: route(compactProfile) },
  { path: "/mergeBatch", handler: route(mergeBatch) },
  { path: "/compactPolicy", handler: route(compactPolicy) },
  { path: "/publishSchedule", handler: route(publishSchedule) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
