import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { triggerRollback } from "./rollback_trigger";
import { buildRoster } from "./build_roster";
import { rotateBundle } from "./rotate_bundle";
import { archiveArtifact } from "./archive_artifact";
import { exportRoster } from "./export_roster";
import { validateReceipt } from "./validate_receipt";
import { resolveDigest } from "./resolve_digest";
import { formatThreshold } from "./format_threshold";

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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/triggerRollback", express.Router({ mergeParams: true }).post("/", triggerRollback));
app.use("/buildRoster", express.Router({ mergeParams: true }).post("/", buildRoster));
app.use("/rotateBundle", express.Router({ mergeParams: true }).post("/", rotateBundle));
app.use("/archiveArtifact", express.Router({ mergeParams: true }).post("/", archiveArtifact));
app.use("/exportRoster", express.Router({ mergeParams: true }).post("/", exportRoster));
app.use("/validateReceipt/:id", express.Router({ mergeParams: true }).post("/", validateReceipt));
app.use("/resolveDigest", express.Router({ mergeParams: true }).post("/", resolveDigest));
app.use("/formatThreshold", express.Router({ mergeParams: true }).post("/", formatThreshold));

app.listen(3000, "0.0.0.0");
