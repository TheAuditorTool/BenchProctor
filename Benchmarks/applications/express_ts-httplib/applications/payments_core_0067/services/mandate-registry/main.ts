import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { registerMandate } from "./mandate_register";
import { annotateIndex } from "./annotate_index";
import { collectReceipt } from "./collect_receipt";
import { exportBundle } from "./export_bundle";
import { exportPolicy } from "./export_policy";
import { rotateManifest } from "./rotate_manifest";
import { verifyPolicy } from "./verify_policy";
import { renderReport } from "./render_report";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/registerMandate", handler: route(registerMandate) },
  { path: "/annotateIndex", handler: route(annotateIndex) },
  { path: "/collectReceipt", handler: route(collectReceipt) },
  { path: "/exportBundle", handler: route(exportBundle) },
  { path: "/exportPolicy", handler: route(exportPolicy) },
  { path: "/rotateManifest", handler: route(rotateManifest) },
  { path: "/verifyPolicy", handler: route(verifyPolicy) },
  { path: "/renderReport", handler: route(renderReport) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
