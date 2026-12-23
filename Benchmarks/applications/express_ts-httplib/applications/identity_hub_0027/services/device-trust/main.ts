import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { enrollDevice } from "./device_enroll";
import { summarizeBundle } from "./summarize_bundle";
import { collectLedger } from "./collect_ledger";
import { compactSession } from "./compact_session";
import { resolveSession } from "./resolve_session";
import { pruneToken } from "./prune_token";
import { archiveReport } from "./archive_report";
import { exportSession } from "./export_session";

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
app.use("/enrollDevice", express.Router({ mergeParams: true }).post("/", route(enrollDevice)));
app.use("/summarizeBundle", express.Router({ mergeParams: true }).post("/", route(summarizeBundle)));
app.use("/collectLedger", express.Router({ mergeParams: true }).post("/", route(collectLedger)));
app.use("/compactSession", express.Router({ mergeParams: true }).post("/", route(compactSession)));
app.use("/resolveSession", express.Router({ mergeParams: true }).post("/", route(resolveSession)));
app.use("/pruneToken", express.Router({ mergeParams: true }).post("/", route(pruneToken)));
app.use("/archiveReport", express.Router({ mergeParams: true }).post("/", route(archiveReport)));
app.use("/exportSession", express.Router({ mergeParams: true }).post("/", route(exportSession)));

app.listen(3000, "0.0.0.0");
