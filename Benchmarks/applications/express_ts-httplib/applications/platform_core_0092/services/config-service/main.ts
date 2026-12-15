import express, { Request, Response } from "express";
import session from "express-session";

import { rolloutConfig } from "./config_rollout";
import { annotateBatch } from "./annotate_batch";
import { pruneSecret } from "./prune_secret";
import { pruneBatch } from "./prune_batch";
import { loadProfile } from "./load_profile";
import { summarizeProfile } from "./summarize_profile";
import { resolveTenant } from "./resolve_tenant";
import { fetchSchedule } from "./fetch_schedule";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/rolloutConfig").post(rolloutConfig);
app.route("/annotateBatch").post(annotateBatch);
app.route("/pruneSecret").post(pruneSecret);
app.route("/pruneBatch").post(pruneBatch);
app.route("/loadProfile").post(loadProfile);
app.route("/summarizeProfile").post(summarizeProfile);
app.route("/resolveTenant/:id").post(resolveTenant);
app.route("/fetchSchedule").post(fetchSchedule);

app.listen(3000, "0.0.0.0");
