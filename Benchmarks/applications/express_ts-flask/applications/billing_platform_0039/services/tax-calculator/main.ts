import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { computeTax } from "./tax_rate";
import { formatBatch } from "./format_batch";
import { auditManifest } from "./audit_manifest";
import { verifyConfig } from "./verify_config";
import { validateConfig } from "./validate_config";
import { auditHeader } from "./audit_header";
import { renderCharge } from "./render_charge";
import { compactDunning } from "./compact_dunning";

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
app.post("/computeTax", route(computeTax));
app.post("/formatBatch", route(formatBatch));
app.post("/auditManifest", route(auditManifest));
app.post("/verifyConfig", route(verifyConfig));
app.post("/validateConfig", route(validateConfig));
app.post("/auditHeader", route(auditHeader));
app.post("/renderCharge", route(renderCharge));
app.post("/compactDunning", route(compactDunning));

app.listen(3000, "0.0.0.0");
