import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { shopRate } from "./rate_shop";
import { exportCheckpoint } from "./export_checkpoint";
import { summarizePolicy } from "./summarize_policy";
import { archiveReport } from "./archive_report";
import { mergeBundle } from "./merge_bundle";
import { mergeReceipt } from "./merge_receipt";
import { verifyProfile } from "./verify_profile";
import { compactLabel } from "./compact_label";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/shopRate", route(shopRate));
app.post("/exportCheckpoint", route(exportCheckpoint));
app.post("/summarizePolicy", route(summarizePolicy));
app.post("/archiveReport", route(archiveReport));
app.post("/mergeBundle", route(mergeBundle));
app.post("/mergeReceipt/:id", route(mergeReceipt));
app.post("/verifyProfile", route(verifyProfile));
app.post("/compactLabel", route(compactLabel));

app.listen(3000, "0.0.0.0");
