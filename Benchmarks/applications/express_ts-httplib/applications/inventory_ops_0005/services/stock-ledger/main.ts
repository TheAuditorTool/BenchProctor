import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { adjustStock } from "./stock_adjust";
import { normalizeRecord } from "./normalize_record";
import { collectLedger } from "./collect_ledger";
import { renderProfile } from "./render_profile";
import { pruneLedger } from "./prune_ledger";
import { mergeThreshold } from "./merge_threshold";
import { summarizeAllocation } from "./summarize_allocation";
import { renderHeader } from "./render_header";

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
app.route("/adjustStock").post(route(adjustStock));
app.route("/normalizeRecord").post(route(normalizeRecord));
app.route("/collectLedger").post(route(collectLedger));
app.route("/renderProfile").post(route(renderProfile));
app.route("/pruneLedger").post(route(pruneLedger));
app.route("/mergeThreshold").post(route(mergeThreshold));
app.route("/summarizeAllocation/:id").post(route(summarizeAllocation));
app.route("/renderHeader").post(route(renderHeader));

app.listen(3000, "0.0.0.0");
