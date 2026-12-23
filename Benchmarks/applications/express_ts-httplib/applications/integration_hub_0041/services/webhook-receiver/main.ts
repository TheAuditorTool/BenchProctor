import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { acceptWebhook } from "./webhook_accept";
import { formatThreshold } from "./format_threshold";
import { formatSnapshot } from "./format_snapshot";
import { renderHeader } from "./render_header";
import { publishRecord } from "./publish_record";
import { fetchWebhook } from "./fetch_webhook";
import { rotateLedger } from "./rotate_ledger";
import { formatHeader } from "./format_header";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/acceptWebhook").post(acceptWebhook);
app.route("/formatThreshold").post(formatThreshold);
app.route("/formatSnapshot").post(formatSnapshot);
app.route("/renderHeader").post(renderHeader);
app.route("/publishRecord").post(publishRecord);
app.route("/fetchWebhook").post(fetchWebhook);
app.route("/rotateLedger").post(rotateLedger);
app.route("/formatHeader").post(formatHeader);

app.listen(3000, "0.0.0.0");
