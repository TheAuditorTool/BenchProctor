import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { streamActivity } from "./activity_stream";
import { mergeManifest } from "./merge_manifest";
import { summarizeHeader } from "./summarize_header";
import { mergeLedger } from "./merge_ledger";
import { compactSnapshot } from "./compact_snapshot";
import { formatManifest } from "./format_manifest";
import { reconcileHeader } from "./reconcile_header";
import { mergeSummary } from "./merge_summary";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/streamActivity", express.Router({ mergeParams: true }).post("/", route(streamActivity)));
app.use("/mergeManifest", express.Router({ mergeParams: true }).post("/", route(mergeManifest)));
app.use("/summarizeHeader/:id", express.Router({ mergeParams: true }).post("/", route(summarizeHeader)));
app.use("/mergeLedger", express.Router({ mergeParams: true }).post("/", route(mergeLedger)));
app.use("/compactSnapshot", express.Router({ mergeParams: true }).post("/", route(compactSnapshot)));
app.use("/formatManifest", express.Router({ mergeParams: true }).post("/", route(formatManifest)));
app.use("/reconcileHeader", express.Router({ mergeParams: true }).post("/", route(reconcileHeader)));
app.use("/mergeSummary", express.Router({ mergeParams: true }).post("/", route(mergeSummary)));

app.listen(3000, "0.0.0.0");
