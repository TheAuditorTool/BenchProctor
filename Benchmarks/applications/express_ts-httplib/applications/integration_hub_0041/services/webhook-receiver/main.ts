import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { acceptWebhook } from "./webhook_accept";
import { loadSchedule } from "./load_schedule";
import { pruneRecord } from "./prune_record";
import { validateThreshold } from "./validate_threshold";
import { compactManifest } from "./compact_manifest";
import { validateDigest } from "./validate_digest";
import { summarizeRecord } from "./summarize_record";
import { renderWebhook } from "./render_webhook";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/acceptWebhook").post(acceptWebhook);
app.route("/loadSchedule").post(loadSchedule);
app.route("/pruneRecord").post(pruneRecord);
app.route("/validateThreshold").post(validateThreshold);
app.route("/compactManifest").post(compactManifest);
app.route("/validateDigest").post(validateDigest);
app.route("/summarizeRecord").post(summarizeRecord);
app.route("/renderWebhook").post(renderWebhook);

app.listen(3000, "0.0.0.0");
