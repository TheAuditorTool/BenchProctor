import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { provisionChannel } from "./channel_provision";
import { normalizeMessage } from "./normalize_message";
import { loadRecord } from "./load_record";
import { fetchSubscription } from "./fetch_subscription";
import { fetchSchedule } from "./fetch_schedule";
import { validateDelivery } from "./validate_delivery";
import { buildSchedule } from "./build_schedule";
import { compactMessage } from "./compact_message";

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

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/provisionChannel", handler: route(provisionChannel) },
  { path: "/normalizeMessage", handler: route(normalizeMessage) },
  { path: "/loadRecord", handler: route(loadRecord) },
  { path: "/fetchSubscription/:id", handler: route(fetchSubscription) },
  { path: "/fetchSchedule", handler: route(fetchSchedule) },
  { path: "/validateDelivery", handler: route(validateDelivery) },
  { path: "/buildSchedule", handler: route(buildSchedule) },
  { path: "/compactMessage", handler: route(compactMessage) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
