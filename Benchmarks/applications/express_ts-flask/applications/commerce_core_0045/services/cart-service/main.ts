import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { updateCart } from "./cart_update";
import { exportFulfillment } from "./export_fulfillment";
import { validateManifest } from "./validate_manifest";
import { auditIndex } from "./audit_index";
import { summarizeThreshold } from "./summarize_threshold";
import { pruneWindow } from "./prune_window";
import { formatSchedule } from "./format_schedule";
import { annotateLedger } from "./annotate_ledger";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/updateCart", express.Router({ mergeParams: true }).post("/", route(updateCart)));
app.use("/exportFulfillment", express.Router({ mergeParams: true }).post("/", route(exportFulfillment)));
app.use("/validateManifest", express.Router({ mergeParams: true }).post("/", route(validateManifest)));
app.use("/auditIndex", express.Router({ mergeParams: true }).post("/", route(auditIndex)));
app.use("/summarizeThreshold", express.Router({ mergeParams: true }).post("/", route(summarizeThreshold)));
app.use("/pruneWindow", express.Router({ mergeParams: true }).post("/", route(pruneWindow)));
app.use("/formatSchedule", express.Router({ mergeParams: true }).post("/", route(formatSchedule)));
app.use("/annotateLedger", express.Router({ mergeParams: true }).post("/", route(annotateLedger)));

app.listen(3000, "0.0.0.0");
