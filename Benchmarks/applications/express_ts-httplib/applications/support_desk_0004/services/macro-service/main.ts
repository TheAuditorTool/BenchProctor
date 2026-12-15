import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { applyMacro } from "./macro_apply";
import { summarizeCheckpoint } from "./summarize_checkpoint";
import { renderBatch } from "./render_batch";
import { compactSnapshot } from "./compact_snapshot";
import { formatLedger } from "./format_ledger";
import { compactReport } from "./compact_report";
import { normalizeTicket } from "./normalize_ticket";
import { normalizeRecord } from "./normalize_record";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/applyMacro", handler: route(applyMacro) },
  { path: "/summarizeCheckpoint", handler: route(summarizeCheckpoint) },
  { path: "/renderBatch", handler: route(renderBatch) },
  { path: "/compactSnapshot", handler: route(compactSnapshot) },
  { path: "/formatLedger", handler: route(formatLedger) },
  { path: "/compactReport", handler: route(compactReport) },
  { path: "/normalizeTicket", handler: route(normalizeTicket) },
  { path: "/normalizeRecord", handler: route(normalizeRecord) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
