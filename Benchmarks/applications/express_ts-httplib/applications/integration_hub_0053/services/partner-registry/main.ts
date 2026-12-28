import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { registerPartner } from "./partner_register";
import { enrichReceipt } from "./enrich_receipt";
import { archiveSnapshot } from "./archive_snapshot";
import { summarizeMapping } from "./summarize_mapping";
import { rotateReport } from "./rotate_report";
import { renderReport } from "./render_report";
import { enrichWebhook } from "./enrich_webhook";
import { fetchWebhook } from "./fetch_webhook";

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
app.post("/registerPartner", route(registerPartner));
app.post("/enrichReceipt", route(enrichReceipt));
app.post("/archiveSnapshot", route(archiveSnapshot));
app.post("/summarizeMapping", route(summarizeMapping));
app.post("/rotateReport", route(rotateReport));
app.post("/renderReport", route(renderReport));
app.post("/enrichWebhook", route(enrichWebhook));
app.post("/fetchWebhook", route(fetchWebhook));

app.listen(3000, "0.0.0.0");
