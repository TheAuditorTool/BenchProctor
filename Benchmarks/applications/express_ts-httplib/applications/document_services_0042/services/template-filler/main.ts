import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { fillTemplate } from "./template_fill";
import { buildSchedule } from "./build_schedule";
import { buildPolicy } from "./build_policy";
import { formatIndex } from "./format_index";
import { auditSchedule } from "./audit_schedule";
import { collectReport } from "./collect_report";
import { mergeWindow } from "./merge_window";
import { validateHeader } from "./validate_header";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/fillTemplate", route(fillTemplate));
app.post("/buildSchedule", route(buildSchedule));
app.post("/buildPolicy", route(buildPolicy));
app.post("/formatIndex", route(formatIndex));
app.post("/auditSchedule/:id", route(auditSchedule));
app.post("/collectReport", route(collectReport));
app.post("/mergeWindow", route(mergeWindow));
app.post("/validateHeader", route(validateHeader));

app.listen(3000, "0.0.0.0");
