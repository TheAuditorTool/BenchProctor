import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { dispatchCarrier } from "./carrier_dispatch";
import { resolveRecord } from "./resolve_record";
import { renderIndex } from "./render_index";
import { rotateSchedule } from "./rotate_schedule";
import { reconcileBundle } from "./reconcile_bundle";
import { formatDigest } from "./format_digest";
import { collectHeader } from "./collect_header";
import { summarizeBundle } from "./summarize_bundle";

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
  { path: "/dispatchCarrier", handler: route(dispatchCarrier) },
  { path: "/resolveRecord", handler: route(resolveRecord) },
  { path: "/renderIndex", handler: route(renderIndex) },
  { path: "/rotateSchedule", handler: route(rotateSchedule) },
  { path: "/reconcileBundle", handler: route(reconcileBundle) },
  { path: "/formatDigest", handler: route(formatDigest) },
  { path: "/collectHeader", handler: route(collectHeader) },
  { path: "/summarizeBundle", handler: route(summarizeBundle) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
