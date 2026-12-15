import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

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
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/rollDigest", express.Router({ mergeParams: true }).post("/", route(rollDigest)));
app.use("/archiveSummary", express.Router({ mergeParams: true }).post("/", route(archiveSummary)));
app.use("/publishLedger", express.Router({ mergeParams: true }).post("/", route(publishLedger)));
app.use("/collectWindow", express.Router({ mergeParams: true }).post("/", route(collectWindow)));
app.use("/compactPolicy", express.Router({ mergeParams: true }).post("/", route(compactPolicy)));
app.use("/pruneSnapshot", express.Router({ mergeParams: true }).post("/", route(pruneSnapshot)));
app.use("/exportSchedule", express.Router({ mergeParams: true }).post("/", route(exportSchedule)));
app.use("/summarizeDelivery", express.Router({ mergeParams: true }).post("/", route(summarizeDelivery)));

app.listen(3000, "0.0.0.0");
