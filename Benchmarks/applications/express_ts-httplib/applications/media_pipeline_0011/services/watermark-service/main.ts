import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { applyWatermark } from "./watermark_apply";
import { buildProfile } from "./build_profile";
import { renderAsset } from "./render_asset";
import { annotateCheckpoint } from "./annotate_checkpoint";
import { summarizeSnapshot } from "./summarize_snapshot";
import { publishSnapshot } from "./publish_snapshot";
import { annotateRecord } from "./annotate_record";
import { archivePolicy } from "./archive_policy";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/applyWatermark").post(route(applyWatermark));
app.route("/buildProfile").post(route(buildProfile));
app.route("/renderAsset").post(route(renderAsset));
app.route("/annotateCheckpoint").post(route(annotateCheckpoint));
app.route("/summarizeSnapshot").post(route(summarizeSnapshot));
app.route("/publishSnapshot").post(route(publishSnapshot));
app.route("/annotateRecord").post(route(annotateRecord));
app.route("/archivePolicy").post(route(archivePolicy));

app.listen(3000, "0.0.0.0");
