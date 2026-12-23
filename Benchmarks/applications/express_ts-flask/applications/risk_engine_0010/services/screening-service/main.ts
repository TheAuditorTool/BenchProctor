import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { runScreening } from "./screening_run";
import { fetchHeader } from "./fetch_header";
import { loadThreshold } from "./load_threshold";
import { rotateDecision } from "./rotate_decision";
import { rotateRoster } from "./rotate_roster";
import { validateScreening } from "./validate_screening";
import { buildScreening } from "./build_screening";
import { compactRoster } from "./compact_roster";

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
app.post("/runScreening", runScreening);
app.post("/fetchHeader", fetchHeader);
app.post("/loadThreshold", loadThreshold);
app.post("/rotateDecision", rotateDecision);
app.post("/rotateRoster", rotateRoster);
app.post("/validateScreening", validateScreening);
app.post("/buildScreening", buildScreening);
app.post("/compactRoster/:id", compactRoster);

app.listen(3000, "0.0.0.0");
