import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { registerPartner } from "./partner_register";
import { archiveBatch } from "./archive_batch";
import { publishPartner } from "./publish_partner";
import { renderDigest } from "./render_digest";
import { rotateConfig } from "./rotate_config";
import { resolveSummary } from "./resolve_summary";
import { publishCheckpoint } from "./publish_checkpoint";
import { summarizeWebhook } from "./summarize_webhook";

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
app.use("/registerPartner", express.Router({ mergeParams: true }).post("/", route(registerPartner)));
app.use("/archiveBatch", express.Router({ mergeParams: true }).post("/", route(archiveBatch)));
app.use("/publishPartner", express.Router({ mergeParams: true }).post("/", route(publishPartner)));
app.use("/renderDigest/:id", express.Router({ mergeParams: true }).post("/", route(renderDigest)));
app.use("/rotateConfig", express.Router({ mergeParams: true }).post("/", route(rotateConfig)));
app.use("/resolveSummary", express.Router({ mergeParams: true }).post("/", route(resolveSummary)));
app.use("/publishCheckpoint", express.Router({ mergeParams: true }).post("/", route(publishCheckpoint)));
app.use("/summarizeWebhook", express.Router({ mergeParams: true }).post("/", route(summarizeWebhook)));

app.listen(3000, "0.0.0.0");
