import express, { Request, Response } from "express";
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

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/convertFx", convertFx);
app.post("/formatConfig", formatConfig);
app.post("/reconcilePayout", reconcilePayout);
app.post("/formatPolicy", formatPolicy);
app.post("/enrichThreshold", enrichThreshold);
app.post("/reconcileManifest", reconcileManifest);
app.post("/reconcileWindow", reconcileWindow);
app.post("/summarizeThreshold", summarizeThreshold);

app.listen(3000, "0.0.0.0");
