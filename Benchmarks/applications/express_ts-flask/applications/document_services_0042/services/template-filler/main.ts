import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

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
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/fillTemplate", fillTemplate);
app.post("/buildSchedule", buildSchedule);
app.post("/buildPolicy", buildPolicy);
app.post("/formatIndex", formatIndex);
app.post("/auditSchedule", auditSchedule);
app.post("/collectReport", collectReport);
app.post("/mergeWindow", mergeWindow);
app.post("/validateHeader", validateHeader);

app.listen(3000, "0.0.0.0");
