import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { verifySignature } from "./signature_verify";
import { pruneSchedule } from "./prune_schedule";
import { enrichSnapshot } from "./enrich_snapshot";
import { collectConnector } from "./collect_connector";
import { rotateConfig } from "./rotate_config";
import { archiveCheckpoint } from "./archive_checkpoint";
import { collectBatch } from "./collect_batch";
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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/verifySignature", verifySignature);
app.post("/pruneSchedule", pruneSchedule);
app.post("/enrichSnapshot", enrichSnapshot);
app.post("/collectConnector", collectConnector);
app.post("/rotateConfig", rotateConfig);
app.post("/archiveCheckpoint", archiveCheckpoint);
app.post("/collectBatch", collectBatch);
app.post("/fetchWebhook", fetchWebhook);

app.listen(3000, "0.0.0.0");
