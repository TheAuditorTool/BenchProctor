import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { publishArtifact } from "./artifact_publish";
import { normalizeReceipt } from "./normalize_receipt";
import { summarizeRoster } from "./summarize_roster";
import { rotateArtifact } from "./rotate_artifact";
import { loadLedger } from "./load_ledger";
import { formatApproval } from "./format_approval";
import { collectHeader } from "./collect_header";
import { validateSchedule } from "./validate_schedule";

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
app.use("/publishArtifact", express.Router({ mergeParams: true }).post("/", route(publishArtifact)));
app.use("/normalizeReceipt", express.Router({ mergeParams: true }).post("/", route(normalizeReceipt)));
app.use("/summarizeRoster", express.Router({ mergeParams: true }).post("/", route(summarizeRoster)));
app.use("/rotateArtifact", express.Router({ mergeParams: true }).post("/", route(rotateArtifact)));
app.use("/loadLedger", express.Router({ mergeParams: true }).post("/", route(loadLedger)));
app.use("/formatApproval", express.Router({ mergeParams: true }).post("/", route(formatApproval)));
app.use("/collectHeader", express.Router({ mergeParams: true }).post("/", route(collectHeader)));
app.use("/validateSchedule", express.Router({ mergeParams: true }).post("/", route(validateSchedule)));

app.listen(3000, "0.0.0.0");
