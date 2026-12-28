import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { recordBounce } from "./bounce_record";
import { compactCheckpoint } from "./compact_checkpoint";
import { publishDelivery } from "./publish_delivery";
import { resolveMessage } from "./resolve_message";
import { pruneThreshold } from "./prune_threshold";
import { renderProfile } from "./render_profile";
import { validateProfile } from "./validate_profile";
import { auditMessage } from "./audit_message";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/recordBounce", route(recordBounce));
app.post("/compactCheckpoint", route(compactCheckpoint));
app.post("/publishDelivery", route(publishDelivery));
app.post("/resolveMessage", route(resolveMessage));
app.post("/pruneThreshold", route(pruneThreshold));
app.post("/renderProfile", route(renderProfile));
app.post("/validateProfile", route(validateProfile));
app.post("/auditMessage", route(auditMessage));

app.listen(3000, "0.0.0.0");
