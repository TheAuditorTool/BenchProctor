import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { publishMessage } from "./message_publish";
import { fetchMessage } from "./fetch_message";
import { summarizeChannel } from "./summarize_channel";
import { publishSummary } from "./publish_summary";
import { archiveManifest } from "./archive_manifest";
import { mergeHeader } from "./merge_header";
import { exportBundle } from "./export_bundle";
import { fetchManifest } from "./fetch_manifest";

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

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/publishMessage", express.Router({ mergeParams: true }).post("/", publishMessage));
app.use("/fetchMessage", express.Router({ mergeParams: true }).post("/", fetchMessage));
app.use("/summarizeChannel", express.Router({ mergeParams: true }).post("/", summarizeChannel));
app.use("/publishSummary", express.Router({ mergeParams: true }).post("/", publishSummary));
app.use("/archiveManifest", express.Router({ mergeParams: true }).post("/", archiveManifest));
app.use("/mergeHeader", express.Router({ mergeParams: true }).post("/", mergeHeader));
app.use("/exportBundle", express.Router({ mergeParams: true }).post("/", exportBundle));
app.use("/fetchManifest", express.Router({ mergeParams: true }).post("/", fetchManifest));

app.listen(3000, "0.0.0.0");
