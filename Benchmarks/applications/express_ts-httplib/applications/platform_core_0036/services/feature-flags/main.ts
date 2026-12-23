import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { evaluateFlag } from "./flag_evaluate";
import { rotateWindow } from "./rotate_window";
import { loadSnapshot } from "./load_snapshot";
import { rotateDigest } from "./rotate_digest";
import { publishPolicy } from "./publish_policy";
import { collectBundle } from "./collect_bundle";
import { validateFlag } from "./validate_flag";
import { verifySchedule } from "./verify_schedule";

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
app.route("/evaluateFlag").post(evaluateFlag);
app.route("/rotateWindow").post(rotateWindow);
app.route("/loadSnapshot").post(loadSnapshot);
app.route("/rotateDigest").post(rotateDigest);
app.route("/publishPolicy").post(publishPolicy);
app.route("/collectBundle").post(collectBundle);
app.route("/validateFlag").post(validateFlag);
app.route("/verifySchedule").post(verifySchedule);

app.listen(3000, "0.0.0.0");
