import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { registerService } from "./service_register";
import { pruneHeader } from "./prune_header";
import { buildBatch } from "./build_batch";
import { pruneConfig } from "./prune_config";
import { validateRoster } from "./validate_roster";
import { formatIndex } from "./format_index";
import { fetchReceipt } from "./fetch_receipt";
import { archiveThreshold } from "./archive_threshold";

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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/registerService").post(registerService);
app.route("/pruneHeader").post(pruneHeader);
app.route("/buildBatch").post(buildBatch);
app.route("/pruneConfig").post(pruneConfig);
app.route("/validateRoster").post(validateRoster);
app.route("/formatIndex").post(formatIndex);
app.route("/fetchReceipt").post(fetchReceipt);
app.route("/archiveThreshold").post(archiveThreshold);

app.listen(3000, "0.0.0.0");
