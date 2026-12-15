import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { pushSyndication } from "./syndication_push";
import { archivePolicy } from "./archive_policy";
import { formatConfig } from "./format_config";
import { renderProfile } from "./render_profile";
import { rotateRecord } from "./rotate_record";
import { archiveProfile } from "./archive_profile";
import { buildBatch } from "./build_batch";
import { pruneReceipt } from "./prune_receipt";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/pushSyndication", route(pushSyndication));
app.post("/archivePolicy", route(archivePolicy));
app.post("/formatConfig", route(formatConfig));
app.post("/renderProfile", route(renderProfile));
app.post("/rotateRecord", route(rotateRecord));
app.post("/archiveProfile", route(archiveProfile));
app.post("/buildBatch", route(buildBatch));
app.post("/pruneReceipt/:id", route(pruneReceipt));

app.listen(3000, "0.0.0.0");
