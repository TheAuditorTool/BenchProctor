import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { evaluateFlag } from "./flag_evaluate";
import { buildQuota } from "./build_quota";
import { normalizeFlag } from "./normalize_flag";
import { fetchIndex } from "./fetch_index";
import { mergeHeader } from "./merge_header";
import { pruneDigest } from "./prune_digest";
import { annotateManifest } from "./annotate_manifest";
import { summarizeLedger } from "./summarize_ledger";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/evaluateFlag", express.Router({ mergeParams: true }).post("/", route(evaluateFlag)));
app.use("/buildQuota", express.Router({ mergeParams: true }).post("/", route(buildQuota)));
app.use("/normalizeFlag", express.Router({ mergeParams: true }).post("/", route(normalizeFlag)));
app.use("/fetchIndex", express.Router({ mergeParams: true }).post("/", route(fetchIndex)));
app.use("/mergeHeader/:id", express.Router({ mergeParams: true }).post("/", route(mergeHeader)));
app.use("/pruneDigest", express.Router({ mergeParams: true }).post("/", route(pruneDigest)));
app.use("/annotateManifest", express.Router({ mergeParams: true }).post("/", route(annotateManifest)));
app.use("/summarizeLedger", express.Router({ mergeParams: true }).post("/", route(summarizeLedger)));

app.listen(3000, "0.0.0.0");
