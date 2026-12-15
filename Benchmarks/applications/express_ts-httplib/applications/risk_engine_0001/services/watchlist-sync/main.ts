import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { syncWatchlist } from "./watchlist_sync";
import { reconcileSchedule } from "./reconcile_schedule";
import { fetchBundle } from "./fetch_bundle";
import { collectDecision } from "./collect_decision";
import { exportSnapshot } from "./export_snapshot";
import { annotateReceipt } from "./annotate_receipt";
import { resolveIndex } from "./resolve_index";
import { loadWindow } from "./load_window";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/syncWatchlist", route(syncWatchlist));
app.post("/reconcileSchedule", route(reconcileSchedule));
app.post("/fetchBundle", route(fetchBundle));
app.post("/collectDecision", route(collectDecision));
app.post("/exportSnapshot", route(exportSnapshot));
app.post("/annotateReceipt", route(annotateReceipt));
app.post("/resolveIndex", route(resolveIndex));
app.post("/loadWindow", route(loadWindow));

app.listen(3000, "0.0.0.0");
