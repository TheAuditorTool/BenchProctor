import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { raiseEscalation } from "./escalation_raise";
import { mergeIndex } from "./merge_index";
import { fetchHeader } from "./fetch_header";
import { mergeReport } from "./merge_report";
import { exportRecord } from "./export_record";
import { collectTicket } from "./collect_ticket";
import { enrichEscalation } from "./enrich_escalation";
import { formatReport } from "./format_report";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/raiseEscalation", route(raiseEscalation));
app.post("/mergeIndex/:id", route(mergeIndex));
app.post("/fetchHeader", route(fetchHeader));
app.post("/mergeReport", route(mergeReport));
app.post("/exportRecord", route(exportRecord));
app.post("/collectTicket", route(collectTicket));
app.post("/enrichEscalation", route(enrichEscalation));
app.post("/formatReport", route(formatReport));

app.listen(3000, "0.0.0.0");
