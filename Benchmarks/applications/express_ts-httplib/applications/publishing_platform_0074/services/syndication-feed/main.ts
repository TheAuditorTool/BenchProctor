import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { pushSyndication } from "./syndication_push";
import { renderCheckpoint } from "./render_checkpoint";
import { verifyManifest } from "./verify_manifest";
import { fetchManifest } from "./fetch_manifest";
import { resolveReceipt } from "./resolve_receipt";
import { loadSnapshot } from "./load_snapshot";
import { annotateConfig } from "./annotate_config";
import { compactPolicy } from "./compact_policy";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/pushSyndication", express.Router({ mergeParams: true }).post("/", route(pushSyndication)));
app.use("/renderCheckpoint", express.Router({ mergeParams: true }).post("/", route(renderCheckpoint)));
app.use("/verifyManifest/:id", express.Router({ mergeParams: true }).post("/", route(verifyManifest)));
app.use("/fetchManifest", express.Router({ mergeParams: true }).post("/", route(fetchManifest)));
app.use("/resolveReceipt", express.Router({ mergeParams: true }).post("/", route(resolveReceipt)));
app.use("/loadSnapshot", express.Router({ mergeParams: true }).post("/", route(loadSnapshot)));
app.use("/annotateConfig", express.Router({ mergeParams: true }).post("/", route(annotateConfig)));
app.use("/compactPolicy", express.Router({ mergeParams: true }).post("/", route(compactPolicy)));

app.listen(3000, "0.0.0.0");
