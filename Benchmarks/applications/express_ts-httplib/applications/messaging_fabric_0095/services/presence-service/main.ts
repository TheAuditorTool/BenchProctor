import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { updatePresence } from "./presence_update";
import { reconcileReceipt } from "./reconcile_receipt";
import { verifyPolicy } from "./verify_policy";
import { reconcileProfile } from "./reconcile_profile";
import { reconcileIndex } from "./reconcile_index";
import { summarizeManifest } from "./summarize_manifest";
import { resolveCheckpoint } from "./resolve_checkpoint";
import { reconcilePolicy } from "./reconcile_policy";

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
app.post("/updatePresence", updatePresence);
app.post("/reconcileReceipt", reconcileReceipt);
app.post("/verifyPolicy", verifyPolicy);
app.post("/reconcileProfile/:id", reconcileProfile);
app.post("/reconcileIndex", reconcileIndex);
app.post("/summarizeManifest", summarizeManifest);
app.post("/resolveCheckpoint", resolveCheckpoint);
app.post("/reconcilePolicy", reconcilePolicy);

app.listen(3000, "0.0.0.0");
