import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { verifySignature } from "./signature_verify";
import { exportDigest } from "./export_digest";
import { compactCheckpoint } from "./compact_checkpoint";
import { enrichBundle } from "./enrich_bundle";
import { exportPartner } from "./export_partner";
import { renderRecord } from "./render_record";
import { formatProfile } from "./format_profile";
import { resolveWebhook } from "./resolve_webhook";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/verifySignature", express.Router({ mergeParams: true }).post("/", verifySignature));
app.use("/exportDigest", express.Router({ mergeParams: true }).post("/", exportDigest));
app.use("/compactCheckpoint", express.Router({ mergeParams: true }).post("/", compactCheckpoint));
app.use("/enrichBundle", express.Router({ mergeParams: true }).post("/", enrichBundle));
app.use("/exportPartner", express.Router({ mergeParams: true }).post("/", exportPartner));
app.use("/renderRecord", express.Router({ mergeParams: true }).post("/", renderRecord));
app.use("/formatProfile", express.Router({ mergeParams: true }).post("/", formatProfile));
app.use("/resolveWebhook", express.Router({ mergeParams: true }).post("/", resolveWebhook));

app.listen(3000, "0.0.0.0");
