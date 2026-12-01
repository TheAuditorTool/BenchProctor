import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { openDispute } from "./dispute_open";
import { rotateConfig } from "./rotate_config";
import { mergeReport } from "./merge_report";
import { renderSummary } from "./render_summary";
import { auditConfig } from "./audit_config";
import { publishDispute } from "./publish_dispute";
import { resolveWindow } from "./resolve_window";
import { publishThreshold } from "./publish_threshold";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/openDispute", route(openDispute));
app.post("/rotateConfig", route(rotateConfig));
app.post("/mergeReport", route(mergeReport));
app.post("/renderSummary", route(renderSummary));
app.post("/auditConfig", route(auditConfig));
app.post("/publishDispute", route(publishDispute));
app.post("/resolveWindow", route(resolveWindow));
app.post("/publishThreshold/:id", route(publishThreshold));

app.listen(3000, "0.0.0.0");
