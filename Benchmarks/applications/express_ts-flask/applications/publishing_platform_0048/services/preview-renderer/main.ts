import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { renderPreview } from "./preview_render";
import { formatPolicy } from "./format_policy";
import { fetchRecord } from "./fetch_record";
import { buildSnapshot } from "./build_snapshot";
import { enrichProfile } from "./enrich_profile";
import { collectTaxonomy } from "./collect_taxonomy";
import { archiveHeader } from "./archive_header";
import { resolveLedger } from "./resolve_ledger";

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
  { path: "/renderPreview", handler: route(renderPreview) },
  { path: "/formatPolicy", handler: route(formatPolicy) },
  { path: "/fetchRecord", handler: route(fetchRecord) },
  { path: "/buildSnapshot", handler: route(buildSnapshot) },
  { path: "/enrichProfile", handler: route(enrichProfile) },
  { path: "/collectTaxonomy", handler: route(collectTaxonomy) },
  { path: "/archiveHeader", handler: route(archiveHeader) },
  { path: "/resolveLedger", handler: route(resolveLedger) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
