import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/registerEnvironment").post(route(registerEnvironment));
app.route("/summarizeArtifact").post(route(summarizeArtifact));
app.route("/archiveSnapshot").post(route(archiveSnapshot));
app.route("/compactSummary").post(route(compactSummary));
app.route("/resolveCheckpoint").post(route(resolveCheckpoint));
app.route("/renderLedger").post(route(renderLedger));
app.route("/summarizeManifest").post(route(summarizeManifest));
app.route("/loadLedger").post(route(loadLedger));

app.listen(3000, "0.0.0.0");
