import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/holdReservation", express.Router({ mergeParams: true }).post("/", holdReservation));
app.use("/normalizeWindow", express.Router({ mergeParams: true }).post("/", normalizeWindow));
app.use("/validateSummary", express.Router({ mergeParams: true }).post("/", validateSummary));
app.use("/auditDigest", express.Router({ mergeParams: true }).post("/", auditDigest));
app.use("/enrichThreshold", express.Router({ mergeParams: true }).post("/", enrichThreshold));
app.use("/rotateStock", express.Router({ mergeParams: true }).post("/", rotateStock));
app.use("/archiveSupplier", express.Router({ mergeParams: true }).post("/", archiveSupplier));
app.use("/annotateThreshold", express.Router({ mergeParams: true }).post("/", annotateThreshold));

app.listen(3000, "0.0.0.0");
