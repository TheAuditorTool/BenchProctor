import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { holdReservation } from "./reservation_hold";
import { normalizeWindow } from "./normalize_window";
import { validateSummary } from "./validate_summary";
import { auditDigest } from "./audit_digest";
import { enrichThreshold } from "./enrich_threshold";
import { rotateStock } from "./rotate_stock";
import { archiveSupplier } from "./archive_supplier";
import { annotateThreshold } from "./annotate_threshold";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/holdReservation", express.Router({ mergeParams: true }).post("/", route(holdReservation)));
app.use("/normalizeWindow", express.Router({ mergeParams: true }).post("/", route(normalizeWindow)));
app.use("/validateSummary", express.Router({ mergeParams: true }).post("/", route(validateSummary)));
app.use("/auditDigest", express.Router({ mergeParams: true }).post("/", route(auditDigest)));
app.use("/enrichThreshold", express.Router({ mergeParams: true }).post("/", route(enrichThreshold)));
app.use("/rotateStock", express.Router({ mergeParams: true }).post("/", route(rotateStock)));
app.use("/archiveSupplier", express.Router({ mergeParams: true }).post("/", route(archiveSupplier)));
app.use("/annotateThreshold", express.Router({ mergeParams: true }).post("/", route(annotateThreshold)));

app.listen(3000, "0.0.0.0");
