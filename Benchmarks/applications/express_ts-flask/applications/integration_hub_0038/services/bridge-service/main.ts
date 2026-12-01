import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { bridgeQueue } from "./queue_bridge";
import { fetchDigest } from "./fetch_digest";
import { compactReport } from "./compact_report";
import { auditHeader } from "./audit_header";
import { fetchReport } from "./fetch_report";
import { annotateBundle } from "./annotate_bundle";
import { archivePartner } from "./archive_partner";
import { formatRoster } from "./format_roster";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/bridgeQueue", route(bridgeQueue));
app.post("/fetchDigest", route(fetchDigest));
app.post("/compactReport", route(compactReport));
app.post("/auditHeader/:id", route(auditHeader));
app.post("/fetchReport", route(fetchReport));
app.post("/annotateBundle", route(annotateBundle));
app.post("/archivePartner", route(archivePartner));
app.post("/formatRoster", route(formatRoster));

app.listen(3000, "0.0.0.0");
