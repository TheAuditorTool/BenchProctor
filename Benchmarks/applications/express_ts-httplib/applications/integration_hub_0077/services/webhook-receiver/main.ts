import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { acceptWebhook } from "./webhook_accept";
import { annotateConfig } from "./annotate_config";
import { renderSnapshot } from "./render_snapshot";
import { annotateConnector } from "./annotate_connector";
import { annotateReport } from "./annotate_report";
import { collectRoster } from "./collect_roster";
import { rotateLedger } from "./rotate_ledger";
import { verifyMapping } from "./verify_mapping";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/acceptWebhook", express.Router({ mergeParams: true }).post("/", acceptWebhook));
app.use("/annotateConfig", express.Router({ mergeParams: true }).post("/", annotateConfig));
app.use("/renderSnapshot", express.Router({ mergeParams: true }).post("/", renderSnapshot));
app.use("/annotateConnector", express.Router({ mergeParams: true }).post("/", annotateConnector));
app.use("/annotateReport/:id", express.Router({ mergeParams: true }).post("/", annotateReport));
app.use("/collectRoster", express.Router({ mergeParams: true }).post("/", collectRoster));
app.use("/rotateLedger", express.Router({ mergeParams: true }).post("/", rotateLedger));
app.use("/verifyMapping", express.Router({ mergeParams: true }).post("/", verifyMapping));

app.listen(3000, "0.0.0.0");
