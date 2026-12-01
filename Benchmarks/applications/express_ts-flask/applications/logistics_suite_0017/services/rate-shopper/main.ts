import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { shopRate } from "./rate_shop";
import { exportCheckpoint } from "./export_checkpoint";
import { summarizePolicy } from "./summarize_policy";
import { compactConfig } from "./compact_config";
import { archiveThreshold } from "./archive_threshold";
import { compactDigest } from "./compact_digest";
import { pruneLedger } from "./prune_ledger";
import { buildLedger } from "./build_ledger";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/shopRate", route(shopRate));
app.post("/exportCheckpoint", route(exportCheckpoint));
app.post("/summarizePolicy", route(summarizePolicy));
app.post("/compactConfig/:id", route(compactConfig));
app.post("/archiveThreshold", route(archiveThreshold));
app.post("/compactDigest", route(compactDigest));
app.post("/pruneLedger", route(pruneLedger));
app.post("/buildLedger", route(buildLedger));

app.listen(3000, "0.0.0.0");
