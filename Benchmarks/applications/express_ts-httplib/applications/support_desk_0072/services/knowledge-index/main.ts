import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { searchKnowledge } from "./knowledge_search";
import { validateLedger } from "./validate_ledger";
import { loadHeader } from "./load_header";
import { verifyDigest } from "./verify_digest";
import { summarizeEscalation } from "./summarize_escalation";
import { collectDigest } from "./collect_digest";
import { loadDigest } from "./load_digest";
import { publishSurvey } from "./publish_survey";

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req: Request, res: Response, next: NextFunction): void => {
  const foreign = req.get("Sec-Fetch-Site") === "cross-site";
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
app.use("/validateLedger", express.Router({ mergeParams: true }).post("/", validateLedger));
app.use("/loadHeader", express.Router({ mergeParams: true }).post("/", loadHeader));
app.use("/verifyDigest", express.Router({ mergeParams: true }).post("/", verifyDigest));
app.use("/summarizeEscalation", express.Router({ mergeParams: true }).post("/", summarizeEscalation));
app.use("/collectDigest", express.Router({ mergeParams: true }).post("/", collectDigest));
app.use("/loadDigest", express.Router({ mergeParams: true }).post("/", loadDigest));
app.use("/publishSurvey/:id", express.Router({ mergeParams: true }).post("/", publishSurvey));

app.listen(3000, "0.0.0.0");
