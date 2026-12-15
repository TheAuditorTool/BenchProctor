import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { rollDigest } from "./digest_roll";
import { archiveSummary } from "./archive_summary";
import { publishLedger } from "./publish_ledger";
import { collectWindow } from "./collect_window";
import { compactPolicy } from "./compact_policy";
import { pruneSnapshot } from "./prune_snapshot";
import { exportSchedule } from "./export_schedule";
import { summarizeDelivery } from "./summarize_delivery";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/rollDigest").post(route(rollDigest));
app.route("/archiveSummary").post(route(archiveSummary));
app.route("/publishLedger").post(route(publishLedger));
app.route("/collectWindow").post(route(collectWindow));
app.route("/compactPolicy").post(route(compactPolicy));
app.route("/pruneSnapshot").post(route(pruneSnapshot));
app.route("/exportSchedule").post(route(exportSchedule));
app.route("/summarizeDelivery").post(route(summarizeDelivery));

app.listen(3000, "0.0.0.0");
