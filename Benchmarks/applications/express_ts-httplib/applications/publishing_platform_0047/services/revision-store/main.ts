import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { saveRevision } from "./revision_save";
import { annotateSyndication } from "./annotate_syndication";
import { collectRoster } from "./collect_roster";
import { fetchReceipt } from "./fetch_receipt";
import { renderIndex } from "./render_index";
import { renderTaxonomy } from "./render_taxonomy";
import { pruneRecord } from "./prune_record";
import { auditSyndication } from "./audit_syndication";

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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/saveRevision", express.Router({ mergeParams: true }).post("/", route(saveRevision)));
app.use("/annotateSyndication", express.Router({ mergeParams: true }).post("/", route(annotateSyndication)));
app.use("/collectRoster", express.Router({ mergeParams: true }).post("/", route(collectRoster)));
app.use("/fetchReceipt", express.Router({ mergeParams: true }).post("/", route(fetchReceipt)));
app.use("/renderIndex", express.Router({ mergeParams: true }).post("/", route(renderIndex)));
app.use("/renderTaxonomy", express.Router({ mergeParams: true }).post("/", route(renderTaxonomy)));
app.use("/pruneRecord", express.Router({ mergeParams: true }).post("/", route(pruneRecord)));
app.use("/auditSyndication", express.Router({ mergeParams: true }).post("/", route(auditSyndication)));

app.listen(3000, "0.0.0.0");
