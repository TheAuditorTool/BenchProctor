import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { syncWarehouse } from "./warehouse_sync";
import { reconcilePolicy } from "./reconcile_policy";
import { verifyHeader } from "./verify_header";
import { summarizeLedger } from "./summarize_ledger";
import { summarizeBundle } from "./summarize_bundle";
import { validateRoster } from "./validate_roster";
import { reconcileSchedule } from "./reconcile_schedule";
import { reconcileAllocation } from "./reconcile_allocation";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/syncWarehouse", route(syncWarehouse));
app.post("/reconcilePolicy", route(reconcilePolicy));
app.post("/verifyHeader", route(verifyHeader));
app.post("/summarizeLedger", route(summarizeLedger));
app.post("/summarizeBundle", route(summarizeBundle));
app.post("/validateRoster", route(validateRoster));
app.post("/reconcileSchedule", route(reconcileSchedule));
app.post("/reconcileAllocation", route(reconcileAllocation));

app.listen(3000, "0.0.0.0");
