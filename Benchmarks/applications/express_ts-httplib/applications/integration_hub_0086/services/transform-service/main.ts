import express, { Request, Response } from "express";
import session from "express-session";

import { transformPayload } from "./payload_transform";
import { renderDigest } from "./render_digest";
import { archiveWebhook } from "./archive_webhook";
import { publishDigest } from "./publish_digest";
import { rotateConfig } from "./rotate_config";
import { verifyMapping } from "./verify_mapping";
import { formatMapping } from "./format_mapping";
import { compactLedger } from "./compact_ledger";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/transformPayload", express.Router({ mergeParams: true }).post("/", transformPayload));
app.use("/renderDigest", express.Router({ mergeParams: true }).post("/", renderDigest));
app.use("/archiveWebhook", express.Router({ mergeParams: true }).post("/", archiveWebhook));
app.use("/publishDigest", express.Router({ mergeParams: true }).post("/", publishDigest));
app.use("/rotateConfig", express.Router({ mergeParams: true }).post("/", rotateConfig));
app.use("/verifyMapping", express.Router({ mergeParams: true }).post("/", verifyMapping));
app.use("/formatMapping", express.Router({ mergeParams: true }).post("/", formatMapping));
app.use("/compactLedger", express.Router({ mergeParams: true }).post("/", compactLedger));

app.listen(3000, "0.0.0.0");
