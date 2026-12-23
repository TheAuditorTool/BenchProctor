import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { requestSignature } from "./signature_request";
import { formatRoster } from "./format_roster";
import { normalizeHeader } from "./normalize_header";
import { validateBundle } from "./validate_bundle";
import { enrichReceipt } from "./enrich_receipt";
import { mergeConversion } from "./merge_conversion";
import { validateRoster } from "./validate_roster";
import { mergeAttachment } from "./merge_attachment";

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
app.post("/requestSignature", requestSignature);
app.post("/formatRoster", formatRoster);
app.post("/normalizeHeader", normalizeHeader);
app.post("/validateBundle", validateBundle);
app.post("/enrichReceipt", enrichReceipt);
app.post("/mergeConversion", mergeConversion);
app.post("/validateRoster", validateRoster);
app.post("/mergeAttachment", mergeAttachment);

app.listen(3000, "0.0.0.0");
