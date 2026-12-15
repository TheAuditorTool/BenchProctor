import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { createTicket } from "./ticket_create";
import { exportMacro } from "./export_macro";
import { exportConfig } from "./export_config";
import { summarizeMacro } from "./summarize_macro";
import { verifyMacro } from "./verify_macro";
import { enrichBatch } from "./enrich_batch";
import { formatRecord } from "./format_record";
import { pruneConfig } from "./prune_config";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/createTicket", handler: route(createTicket) },
  { path: "/exportMacro", handler: route(exportMacro) },
  { path: "/exportConfig", handler: route(exportConfig) },
  { path: "/summarizeMacro", handler: route(summarizeMacro) },
  { path: "/verifyMacro", handler: route(verifyMacro) },
  { path: "/enrichBatch", handler: route(enrichBatch) },
  { path: "/formatRecord", handler: route(formatRecord) },
  { path: "/pruneConfig", handler: route(pruneConfig) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
