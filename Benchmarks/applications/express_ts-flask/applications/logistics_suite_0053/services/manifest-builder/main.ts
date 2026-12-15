import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { buildManifest } from "./manifest_build";
import { resolveRoster } from "./resolve_roster";
import { annotateDigest } from "./annotate_digest";
import { compactReport } from "./compact_report";
import { verifyBundle } from "./verify_bundle";
import { archiveWindow } from "./archive_window";
import { normalizeShipment } from "./normalize_shipment";
import { formatIndex } from "./format_index";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/buildManifest", express.Router({ mergeParams: true }).post("/", buildManifest));
app.use("/resolveRoster", express.Router({ mergeParams: true }).post("/", resolveRoster));
app.use("/annotateDigest", express.Router({ mergeParams: true }).post("/", annotateDigest));
app.use("/compactReport", express.Router({ mergeParams: true }).post("/", compactReport));
app.use("/verifyBundle", express.Router({ mergeParams: true }).post("/", verifyBundle));
app.use("/archiveWindow", express.Router({ mergeParams: true }).post("/", archiveWindow));
app.use("/normalizeShipment", express.Router({ mergeParams: true }).post("/", normalizeShipment));
app.use("/formatIndex", express.Router({ mergeParams: true }).post("/", formatIndex));

app.listen(3000, "0.0.0.0");
