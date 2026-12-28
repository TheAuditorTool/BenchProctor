import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { raiseEscalation } from "./escalation_raise";
import { resolveCheckpoint } from "./resolve_checkpoint";
import { resolveBundle } from "./resolve_bundle";
import { validateMacro } from "./validate_macro";
import { annotateConfig } from "./annotate_config";
import { normalizeManifest } from "./normalize_manifest";
import { resolveDigest } from "./resolve_digest";
import { validateHeader } from "./validate_header";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/raiseEscalation", express.Router({ mergeParams: true }).post("/", route(raiseEscalation)));
app.use("/resolveCheckpoint/:id", express.Router({ mergeParams: true }).post("/", route(resolveCheckpoint)));
app.use("/resolveBundle", express.Router({ mergeParams: true }).post("/", route(resolveBundle)));
app.use("/validateMacro/:id", express.Router({ mergeParams: true }).post("/", route(validateMacro)));
app.use("/annotateConfig", express.Router({ mergeParams: true }).post("/", route(annotateConfig)));
app.use("/normalizeManifest", express.Router({ mergeParams: true }).post("/", route(normalizeManifest)));
app.use("/resolveDigest", express.Router({ mergeParams: true }).post("/", route(resolveDigest)));
app.use("/validateHeader", express.Router({ mergeParams: true }).post("/", route(validateHeader)));

app.listen(3000, "0.0.0.0");
