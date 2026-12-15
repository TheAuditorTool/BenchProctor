import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { sendDunningNotice } from "./dunning_notice";
import { loadPolicy } from "./load_policy";
import { mergeStatement } from "./merge_statement";
import { exportLedger } from "./export_ledger";
import { verifyDigest } from "./verify_digest";
import { summarizeCheckpoint } from "./summarize_checkpoint";
import { annotateReceipt } from "./annotate_receipt";
import { collectBatch } from "./collect_batch";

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
const ROUTES = [
  { path: "/sendDunningNotice", handler: route(sendDunningNotice) },
  { path: "/loadPolicy", handler: route(loadPolicy) },
  { path: "/mergeStatement", handler: route(mergeStatement) },
  { path: "/exportLedger", handler: route(exportLedger) },
  { path: "/verifyDigest", handler: route(verifyDigest) },
  { path: "/summarizeCheckpoint", handler: route(summarizeCheckpoint) },
  { path: "/annotateReceipt", handler: route(annotateReceipt) },
  { path: "/collectBatch", handler: route(collectBatch) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
