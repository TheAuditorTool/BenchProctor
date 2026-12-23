import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { attachAsset } from "./asset_attach";
import { compactProfile } from "./compact_profile";
import { resolveProfile } from "./resolve_profile";
import { enrichHeader } from "./enrich_header";
import { enrichThreshold } from "./enrich_threshold";
import { enrichLedger } from "./enrich_ledger";
import { exportArticle } from "./export_article";
import { summarizeIndex } from "./summarize_index";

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
app.use("/attachAsset", express.Router({ mergeParams: true }).post("/", route(attachAsset)));
app.use("/compactProfile", express.Router({ mergeParams: true }).post("/", route(compactProfile)));
app.use("/resolveProfile", express.Router({ mergeParams: true }).post("/", route(resolveProfile)));
app.use("/enrichHeader", express.Router({ mergeParams: true }).post("/", route(enrichHeader)));
app.use("/enrichThreshold", express.Router({ mergeParams: true }).post("/", route(enrichThreshold)));
app.use("/enrichLedger", express.Router({ mergeParams: true }).post("/", route(enrichLedger)));
app.use("/exportArticle/:id", express.Router({ mergeParams: true }).post("/", route(exportArticle)));
app.use("/summarizeIndex", express.Router({ mergeParams: true }).post("/", route(summarizeIndex)));

app.listen(3000, "0.0.0.0");
