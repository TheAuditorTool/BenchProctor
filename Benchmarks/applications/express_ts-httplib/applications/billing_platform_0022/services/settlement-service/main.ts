import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { runSettlement } from "./settlement_batch";
import { summarizeDigest } from "./summarize_digest";
import { renderInvoice } from "./render_invoice";
import { collectDunning } from "./collect_dunning";
import { pruneCharge } from "./prune_charge";
import { publishHeader } from "./publish_header";
import { annotateConfig } from "./annotate_config";
import { buildHeader } from "./build_header";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/runSettlement", express.Router({ mergeParams: true }).post("/", runSettlement));
app.use("/summarizeDigest", express.Router({ mergeParams: true }).post("/", summarizeDigest));
app.use("/renderInvoice/:id", express.Router({ mergeParams: true }).post("/", renderInvoice));
app.use("/collectDunning", express.Router({ mergeParams: true }).post("/", collectDunning));
app.use("/pruneCharge", express.Router({ mergeParams: true }).post("/", pruneCharge));
app.use("/publishHeader", express.Router({ mergeParams: true }).post("/", publishHeader));
app.use("/annotateConfig", express.Router({ mergeParams: true }).post("/", annotateConfig));
app.use("/buildHeader", express.Router({ mergeParams: true }).post("/", buildHeader));

app.listen(3000, "0.0.0.0");
