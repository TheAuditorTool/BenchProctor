import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { triggerRollback } from "./rollback_trigger";
import { loadWindow } from "./load_window";
import { publishHeader } from "./publish_header";
import { verifyHeader } from "./verify_header";
import { mergeDigest } from "./merge_digest";
import { validateThreshold } from "./validate_threshold";
import { archiveBundle } from "./archive_bundle";
import { compactIndex } from "./compact_index";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/triggerRollback", route(triggerRollback));
app.post("/loadWindow", route(loadWindow));
app.post("/publishHeader", route(publishHeader));
app.post("/verifyHeader", route(verifyHeader));
app.post("/mergeDigest", route(mergeDigest));
app.post("/validateThreshold", route(validateThreshold));
app.post("/archiveBundle", route(archiveBundle));
app.post("/compactIndex", route(compactIndex));

app.listen(3000, "0.0.0.0");
