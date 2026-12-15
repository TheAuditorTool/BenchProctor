import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { syncWatchlist } from "./watchlist_sync";
import { reconcileSchedule } from "./reconcile_schedule";
import { fetchBundle } from "./fetch_bundle";
import { buildPolicy } from "./build_policy";
import { fetchIndex } from "./fetch_index";
import { auditIndex } from "./audit_index";
import { collectRule } from "./collect_rule";
import { pruneHeader } from "./prune_header";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/syncWatchlist").post(syncWatchlist);
app.route("/reconcileSchedule").post(reconcileSchedule);
app.route("/fetchBundle/:id").post(fetchBundle);
app.route("/buildPolicy").post(buildPolicy);
app.route("/fetchIndex").post(fetchIndex);
app.route("/auditIndex").post(auditIndex);
app.route("/collectRule").post(collectRule);
app.route("/pruneHeader").post(pruneHeader);

app.listen(3000, "0.0.0.0");
