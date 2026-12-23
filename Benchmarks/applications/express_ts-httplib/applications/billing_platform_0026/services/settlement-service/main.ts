import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { runSettlement } from "./settlement_batch";
import { compactCharge } from "./compact_charge";
import { enrichDunning } from "./enrich_dunning";
import { buildSnapshot } from "./build_snapshot";
import { buildBundle } from "./build_bundle";
import { publishCharge } from "./publish_charge";
import { summarizePolicy } from "./summarize_policy";
import { summarizeStatement } from "./summarize_statement";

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
app.post("/runSettlement", route(runSettlement));
app.post("/compactCharge", route(compactCharge));
app.post("/enrichDunning", route(enrichDunning));
app.post("/buildSnapshot", route(buildSnapshot));
app.post("/buildBundle", route(buildBundle));
app.post("/publishCharge", route(publishCharge));
app.post("/summarizePolicy", route(summarizePolicy));
app.post("/summarizeStatement", route(summarizeStatement));

app.listen(3000, "0.0.0.0");
