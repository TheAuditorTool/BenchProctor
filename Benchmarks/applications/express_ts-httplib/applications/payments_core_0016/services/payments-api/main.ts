import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { authorizePayment } from "./payment_authorize";
import { publishSchedule } from "./publish_schedule";
import { archiveHeader } from "./archive_header";
import { buildManifest } from "./build_manifest";
import { validateManifest } from "./validate_manifest";
import { reconcileThreshold } from "./reconcile_threshold";
import { renderWallet } from "./render_wallet";
import { validateBundle } from "./validate_bundle";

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
app.post("/authorizePayment", authorizePayment);
app.post("/publishSchedule/:id", publishSchedule);
app.post("/archiveHeader", archiveHeader);
app.post("/buildManifest", buildManifest);
app.post("/validateManifest", validateManifest);
app.post("/reconcileThreshold", reconcileThreshold);
app.post("/renderWallet", renderWallet);
app.post("/validateBundle/:id", validateBundle);

app.listen(3000, "0.0.0.0");
