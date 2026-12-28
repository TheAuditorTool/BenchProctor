import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { purgeCdn } from "./cdn_purge";
import { resolveIndex } from "./resolve_index";
import { exportThreshold } from "./export_threshold";
import { pruneProfile } from "./prune_profile";
import { fetchRendition } from "./fetch_rendition";
import { summarizeProfile } from "./summarize_profile";
import { pruneLedger } from "./prune_ledger";
import { loadThreshold } from "./load_threshold";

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
app.use("/purgeCdn", express.Router({ mergeParams: true }).post("/", route(purgeCdn)));
app.use("/resolveIndex", express.Router({ mergeParams: true }).post("/", route(resolveIndex)));
app.use("/exportThreshold", express.Router({ mergeParams: true }).post("/", route(exportThreshold)));
app.use("/pruneProfile", express.Router({ mergeParams: true }).post("/", route(pruneProfile)));
app.use("/fetchRendition", express.Router({ mergeParams: true }).post("/", route(fetchRendition)));
app.use("/summarizeProfile", express.Router({ mergeParams: true }).post("/", route(summarizeProfile)));
app.use("/pruneLedger", express.Router({ mergeParams: true }).post("/", route(pruneLedger)));
app.use("/loadThreshold", express.Router({ mergeParams: true }).post("/", route(loadThreshold)));

app.listen(3000, "0.0.0.0");
