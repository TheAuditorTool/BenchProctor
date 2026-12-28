import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { storeAttachment } from "./attachment_store";
import { auditSnapshot } from "./audit_snapshot";
import { auditMacro } from "./audit_macro";
import { resolveIndex } from "./resolve_index";
import { verifyEscalation } from "./verify_escalation";
import { collectLedger } from "./collect_ledger";
import { reconcileReceipt } from "./reconcile_receipt";
import { resolveRoster } from "./resolve_roster";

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
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/storeAttachment", express.Router({ mergeParams: true }).post("/", route(storeAttachment)));
app.use("/auditSnapshot", express.Router({ mergeParams: true }).post("/", route(auditSnapshot)));
app.use("/auditMacro", express.Router({ mergeParams: true }).post("/", route(auditMacro)));
app.use("/resolveIndex/:id", express.Router({ mergeParams: true }).post("/", route(resolveIndex)));
app.use("/verifyEscalation", express.Router({ mergeParams: true }).post("/", route(verifyEscalation)));
app.use("/collectLedger", express.Router({ mergeParams: true }).post("/", route(collectLedger)));
app.use("/reconcileReceipt", express.Router({ mergeParams: true }).post("/", route(reconcileReceipt)));
app.use("/resolveRoster", express.Router({ mergeParams: true }).post("/", route(resolveRoster)));

app.listen(3000, "0.0.0.0");
