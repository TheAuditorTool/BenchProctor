import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { searchKnowledge } from "./knowledge_search";
import { auditThreshold } from "./audit_threshold";
import { rotateRoster } from "./rotate_roster";
import { buildSnapshot } from "./build_snapshot";
import { renderIndex } from "./render_index";
import { verifyLedger } from "./verify_ledger";
import { compactLedger } from "./compact_ledger";
import { buildReceipt } from "./build_receipt";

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
app.use("/searchKnowledge", express.Router({ mergeParams: true }).post("/", searchKnowledge));
app.use("/auditThreshold", express.Router({ mergeParams: true }).post("/", auditThreshold));
app.use("/rotateRoster", express.Router({ mergeParams: true }).post("/", rotateRoster));
app.use("/buildSnapshot", express.Router({ mergeParams: true }).post("/", buildSnapshot));
app.use("/renderIndex", express.Router({ mergeParams: true }).post("/", renderIndex));
app.use("/verifyLedger/:id", express.Router({ mergeParams: true }).post("/", verifyLedger));
app.use("/compactLedger/:id", express.Router({ mergeParams: true }).post("/", compactLedger));
app.use("/buildReceipt", express.Router({ mergeParams: true }).post("/", buildReceipt));

app.listen(3000, "0.0.0.0");
