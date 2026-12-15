import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { registerEnvironment } from "./environment_register";
import { summarizeArtifact } from "./summarize_artifact";
import { archiveSnapshot } from "./archive_snapshot";
import { compactSummary } from "./compact_summary";
import { resolveCheckpoint } from "./resolve_checkpoint";
import { renderLedger } from "./render_ledger";
import { summarizeManifest } from "./summarize_manifest";
import { loadLedger } from "./load_ledger";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/registerEnvironment").post(registerEnvironment);
app.route("/summarizeArtifact").post(summarizeArtifact);
app.route("/archiveSnapshot").post(archiveSnapshot);
app.route("/compactSummary").post(compactSummary);
app.route("/resolveCheckpoint").post(resolveCheckpoint);
app.route("/renderLedger").post(renderLedger);
app.route("/summarizeManifest").post(summarizeManifest);
app.route("/loadLedger").post(loadLedger);

app.listen(3000, "0.0.0.0");
