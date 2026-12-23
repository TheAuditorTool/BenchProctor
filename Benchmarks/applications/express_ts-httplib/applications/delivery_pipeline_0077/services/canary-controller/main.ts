import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { promoteCanary } from "./canary_promote";
import { pruneLedger } from "./prune_ledger";
import { resolveRelease } from "./resolve_release";
import { reconcileCheckpoint } from "./reconcile_checkpoint";
import { loadCanary } from "./load_canary";
import { summarizeReceipt } from "./summarize_receipt";
import { normalizeRoster } from "./normalize_roster";
import { archiveSchedule } from "./archive_schedule";

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req: Request, res: Response, next: NextFunction): void => {
  const site = req.get("Sec-Fetch-Site");
  const origin = req.get("Origin");
  const host = req.get("Host");
  const foreign = site ? site === "cross-site" : Boolean(origin) && origin !== `https://${host}` && origin !== `http://${host}`;
  if (foreign && req.method !== "GET" && req.method !== "HEAD") {
    res.status(403).json({ error: "cross-site request refused" });
    return;
  }
  next();
};

const app = express();
app.use(limiter);
app.use(sameSite);
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/promoteCanary", express.Router({ mergeParams: true }).post("/", route(promoteCanary)));
app.use("/pruneLedger", express.Router({ mergeParams: true }).post("/", route(pruneLedger)));
app.use("/resolveRelease", express.Router({ mergeParams: true }).post("/", route(resolveRelease)));
app.use("/reconcileCheckpoint", express.Router({ mergeParams: true }).post("/", route(reconcileCheckpoint)));
app.use("/loadCanary", express.Router({ mergeParams: true }).post("/", route(loadCanary)));
app.use("/summarizeReceipt", express.Router({ mergeParams: true }).post("/", route(summarizeReceipt)));
app.use("/normalizeRoster", express.Router({ mergeParams: true }).post("/", route(normalizeRoster)));
app.use("/archiveSchedule", express.Router({ mergeParams: true }).post("/", route(archiveSchedule)));

app.listen(3000, "0.0.0.0");
