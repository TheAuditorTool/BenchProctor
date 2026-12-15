import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { uploadAsset } from "./asset_upload";
import { loadBundle } from "./load_bundle";
import { formatSummary } from "./format_summary";
import { formatCaption } from "./format_caption";
import { exportDigest } from "./export_digest";
import { collectWindow } from "./collect_window";
import { pruneBundle } from "./prune_bundle";
import { reconcileHeader } from "./reconcile_header";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/uploadAsset", route(uploadAsset));
app.post("/loadBundle", route(loadBundle));
app.post("/formatSummary", route(formatSummary));
app.post("/formatCaption", route(formatCaption));
app.post("/exportDigest", route(exportDigest));
app.post("/collectWindow", route(collectWindow));
app.post("/pruneBundle", route(pruneBundle));
app.post("/reconcileHeader", route(reconcileHeader));

app.listen(3000, "0.0.0.0");
