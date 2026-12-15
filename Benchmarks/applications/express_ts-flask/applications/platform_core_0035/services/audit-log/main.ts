import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { appendAudit } from "./audit_append";
import { pruneProfile } from "./prune_profile";
import { loadManifest } from "./load_manifest";
import { publishTenant } from "./publish_tenant";
import { loadPolicy } from "./load_policy";
import { buildWindow } from "./build_window";
import { fetchPolicy } from "./fetch_policy";
import { mergeQuota } from "./merge_quota";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/appendAudit").post(route(appendAudit));
app.route("/pruneProfile").post(route(pruneProfile));
app.route("/loadManifest").post(route(loadManifest));
app.route("/publishTenant").post(route(publishTenant));
app.route("/loadPolicy").post(route(loadPolicy));
app.route("/buildWindow").post(route(buildWindow));
app.route("/fetchPolicy").post(route(fetchPolicy));
app.route("/mergeQuota/:id").post(route(mergeQuota));

app.listen(3000, "0.0.0.0");
