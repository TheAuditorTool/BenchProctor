import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { searchKnowledge } from "./knowledge_search";
import { compactIndex } from "./compact_index";
import { renderTicket } from "./render_ticket";
import { publishHeader } from "./publish_header";
import { archiveWindow } from "./archive_window";
import { resolveCheckpoint } from "./resolve_checkpoint";
import { verifyDigest } from "./verify_digest";
import { mergeCheckpoint } from "./merge_checkpoint";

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

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/searchKnowledge", express.Router({ mergeParams: true }).post("/", route(searchKnowledge)));
app.use("/compactIndex", express.Router({ mergeParams: true }).post("/", route(compactIndex)));
app.use("/renderTicket", express.Router({ mergeParams: true }).post("/", route(renderTicket)));
app.use("/publishHeader", express.Router({ mergeParams: true }).post("/", route(publishHeader)));
app.use("/archiveWindow", express.Router({ mergeParams: true }).post("/", route(archiveWindow)));
app.use("/resolveCheckpoint", express.Router({ mergeParams: true }).post("/", route(resolveCheckpoint)));
app.use("/verifyDigest/:id", express.Router({ mergeParams: true }).post("/", route(verifyDigest)));
app.use("/mergeCheckpoint", express.Router({ mergeParams: true }).post("/", route(mergeCheckpoint)));

app.listen(3000, "0.0.0.0");
