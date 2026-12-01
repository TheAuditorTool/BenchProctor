import express, { Request, Response } from "express";
import session from "express-session";

import { runDeploy } from "./deploy_run";
import { pruneRelease } from "./prune_release";
import { verifyReceipt } from "./verify_receipt";
import { buildApproval } from "./build_approval";
import { compactBatch } from "./compact_batch";
import { buildProfile } from "./build_profile";
import { loadLedger } from "./load_ledger";
import { fetchLedger } from "./fetch_ledger";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/runDeploy", runDeploy);
app.post("/pruneRelease", pruneRelease);
app.post("/verifyReceipt", verifyReceipt);
app.post("/buildApproval", buildApproval);
app.post("/compactBatch", compactBatch);
app.post("/buildProfile", buildProfile);
app.post("/loadLedger", loadLedger);
app.post("/fetchLedger", fetchLedger);

app.listen(3000, "0.0.0.0");
