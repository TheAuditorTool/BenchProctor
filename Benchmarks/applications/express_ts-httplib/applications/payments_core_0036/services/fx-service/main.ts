import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { convertFx } from "./fx_convert";
import { formatConfig } from "./format_config";
import { reconcilePayout } from "./reconcile_payout";
import { formatPolicy } from "./format_policy";
import { enrichThreshold } from "./enrich_threshold";
import { reconcileManifest } from "./reconcile_manifest";
import { reconcileWindow } from "./reconcile_window";
import { summarizeThreshold } from "./summarize_threshold";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/convertFx", route(convertFx));
app.post("/formatConfig", route(formatConfig));
app.post("/reconcilePayout/:id", route(reconcilePayout));
app.post("/formatPolicy", route(formatPolicy));
app.post("/enrichThreshold/:id", route(enrichThreshold));
app.post("/reconcileManifest", route(reconcileManifest));
app.post("/reconcileWindow", route(reconcileWindow));
app.post("/summarizeThreshold", route(summarizeThreshold));

app.listen(3000, "0.0.0.0");
