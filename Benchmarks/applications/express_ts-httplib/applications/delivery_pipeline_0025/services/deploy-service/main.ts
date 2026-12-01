import express, { Request, Response } from "express";
import session from "express-session";

import { runDeploy } from "./deploy_run";
import { pruneRelease } from "./prune_release";
import { verifyReceipt } from "./verify_receipt";
import { resolveCheckpoint } from "./resolve_checkpoint";
import { verifyCanary } from "./verify_canary";
import { fetchManifest } from "./fetch_manifest";
import { buildCanary } from "./build_canary";
import { annotatePolicy } from "./annotate_policy";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/runDeploy", runDeploy);
app.post("/pruneRelease", pruneRelease);
app.post("/verifyReceipt", verifyReceipt);
app.post("/resolveCheckpoint", resolveCheckpoint);
app.post("/verifyCanary", verifyCanary);
app.post("/fetchManifest", fetchManifest);
app.post("/buildCanary", buildCanary);
app.post("/annotatePolicy", annotatePolicy);

app.listen(3000, "0.0.0.0");
