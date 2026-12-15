import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { runSettlement } from "./settlement_batch";
import { collectBundle } from "./collect_bundle";
import { archiveProfile } from "./archive_profile";
import { reconcileRecord } from "./reconcile_record";
import { resolveConfig } from "./resolve_config";
import { loadCharge } from "./load_charge";
import { summarizePolicy } from "./summarize_policy";
import { archiveReceipt } from "./archive_receipt";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/runSettlement", express.Router({ mergeParams: true }).post("/", route(runSettlement)));
app.use("/collectBundle", express.Router({ mergeParams: true }).post("/", route(collectBundle)));
app.use("/archiveProfile", express.Router({ mergeParams: true }).post("/", route(archiveProfile)));
app.use("/reconcileRecord", express.Router({ mergeParams: true }).post("/", route(reconcileRecord)));
app.use("/resolveConfig", express.Router({ mergeParams: true }).post("/", route(resolveConfig)));
app.use("/loadCharge", express.Router({ mergeParams: true }).post("/", route(loadCharge)));
app.use("/summarizePolicy/:id", express.Router({ mergeParams: true }).post("/", route(summarizePolicy)));
app.use("/archiveReceipt", express.Router({ mergeParams: true }).post("/", route(archiveReceipt)));

app.listen(3000, "0.0.0.0");
