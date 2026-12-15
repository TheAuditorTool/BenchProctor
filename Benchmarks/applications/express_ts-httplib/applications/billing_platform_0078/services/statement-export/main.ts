import express, { Request, Response } from "express";
import session from "express-session";

import { buildStatement } from "./statement_build";
import { normalizeDunning } from "./normalize_dunning";
import { auditWindow } from "./audit_window";
import { publishSummary } from "./publish_summary";
import { formatSummary } from "./format_summary";
import { resolveDigest } from "./resolve_digest";
import { exportCharge } from "./export_charge";
import { collectHeader } from "./collect_header";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/buildStatement", express.Router({ mergeParams: true }).post("/", buildStatement));
app.use("/normalizeDunning", express.Router({ mergeParams: true }).post("/", normalizeDunning));
app.use("/auditWindow", express.Router({ mergeParams: true }).post("/", auditWindow));
app.use("/publishSummary", express.Router({ mergeParams: true }).post("/", publishSummary));
app.use("/formatSummary", express.Router({ mergeParams: true }).post("/", formatSummary));
app.use("/resolveDigest", express.Router({ mergeParams: true }).post("/", resolveDigest));
app.use("/exportCharge", express.Router({ mergeParams: true }).post("/", exportCharge));
app.use("/collectHeader", express.Router({ mergeParams: true }).post("/", collectHeader));

app.listen(3000, "0.0.0.0");
