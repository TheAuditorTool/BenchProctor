import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { transformPayload } from "./payload_transform";
import { normalizeHeader } from "./normalize_header";
import { renderPartner } from "./render_partner";
import { renderPolicy } from "./render_policy";
import { resolveCheckpoint } from "./resolve_checkpoint";
import { collectProfile } from "./collect_profile";
import { resolveProfile } from "./resolve_profile";
import { annotateReceipt } from "./annotate_receipt";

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
app.use("/transformPayload", express.Router({ mergeParams: true }).post("/", transformPayload));
app.use("/normalizeHeader/:id", express.Router({ mergeParams: true }).post("/", normalizeHeader));
app.use("/renderPartner", express.Router({ mergeParams: true }).post("/", renderPartner));
app.use("/renderPolicy", express.Router({ mergeParams: true }).post("/", renderPolicy));
app.use("/resolveCheckpoint", express.Router({ mergeParams: true }).post("/", resolveCheckpoint));
app.use("/collectProfile", express.Router({ mergeParams: true }).post("/", collectProfile));
app.use("/resolveProfile", express.Router({ mergeParams: true }).post("/", resolveProfile));
app.use("/annotateReceipt", express.Router({ mergeParams: true }).post("/", annotateReceipt));

app.listen(3000, "0.0.0.0");
