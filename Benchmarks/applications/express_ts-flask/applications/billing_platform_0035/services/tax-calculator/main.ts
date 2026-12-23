import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { computeTax } from "./tax_rate";
import { verifyCheckpoint } from "./verify_checkpoint";
import { publishRoster } from "./publish_roster";
import { rotateCheckpoint } from "./rotate_checkpoint";
import { archiveManifest } from "./archive_manifest";
import { exportIndex } from "./export_index";
import { verifyProfile } from "./verify_profile";
import { rotateBundle } from "./rotate_bundle";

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
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/computeTax", handler: computeTax },
  { path: "/verifyCheckpoint", handler: verifyCheckpoint },
  { path: "/publishRoster", handler: publishRoster },
  { path: "/rotateCheckpoint", handler: rotateCheckpoint },
  { path: "/archiveManifest", handler: archiveManifest },
  { path: "/exportIndex", handler: exportIndex },
  { path: "/verifyProfile", handler: verifyProfile },
  { path: "/rotateBundle", handler: rotateBundle },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
