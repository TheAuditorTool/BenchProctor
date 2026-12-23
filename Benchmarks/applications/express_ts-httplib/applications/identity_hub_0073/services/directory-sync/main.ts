import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { syncDirectory } from "./directory_sync";
import { publishConsent } from "./publish_consent";
import { reconcileManifest } from "./reconcile_manifest";
import { verifyIndex } from "./verify_index";
import { summarizeBatch } from "./summarize_batch";
import { verifySchedule } from "./verify_schedule";
import { resolveDevice } from "./resolve_device";
import { verifyRoster } from "./verify_roster";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/syncDirectory", route(syncDirectory));
app.post("/publishConsent", route(publishConsent));
app.post("/reconcileManifest", route(reconcileManifest));
app.post("/verifyIndex", route(verifyIndex));
app.post("/summarizeBatch", route(summarizeBatch));
app.post("/verifySchedule", route(verifySchedule));
app.post("/resolveDevice", route(resolveDevice));
app.post("/verifyRoster", route(verifyRoster));

app.listen(3000, "0.0.0.0");
