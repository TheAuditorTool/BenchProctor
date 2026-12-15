import express, { Request, Response } from "express";
import session from "express-session";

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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/acceptWebhook", express.Router({ mergeParams: true }).post("/", acceptWebhook));
app.use("/loadSchedule", express.Router({ mergeParams: true }).post("/", loadSchedule));
app.use("/pruneRecord", express.Router({ mergeParams: true }).post("/", pruneRecord));
app.use("/validateThreshold", express.Router({ mergeParams: true }).post("/", validateThreshold));
app.use("/compactManifest/:id", express.Router({ mergeParams: true }).post("/", compactManifest));
app.use("/validateDigest", express.Router({ mergeParams: true }).post("/", validateDigest));
app.use("/summarizeRecord/:id", express.Router({ mergeParams: true }).post("/", summarizeRecord));
app.use("/renderWebhook", express.Router({ mergeParams: true }).post("/", renderWebhook));

app.listen(3000, "0.0.0.0");
