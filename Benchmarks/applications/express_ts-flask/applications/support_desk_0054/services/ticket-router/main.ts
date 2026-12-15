import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { routeTicket } from "./ticket_route";
import { validateLedger } from "./validate_ledger";
import { renderBundle } from "./render_bundle";
import { renderProfile } from "./render_profile";
import { verifySummary } from "./verify_summary";
import { buildManifest } from "./build_manifest";
import { summarizeSurvey } from "./summarize_survey";
import { annotatePolicy } from "./annotate_policy";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/routeTicket").post(routeTicket);
app.route("/validateLedger").post(validateLedger);
app.route("/renderBundle").post(renderBundle);
app.route("/renderProfile").post(renderProfile);
app.route("/verifySummary").post(verifySummary);
app.route("/buildManifest").post(buildManifest);
app.route("/summarizeSurvey").post(summarizeSurvey);
app.route("/annotatePolicy").post(annotatePolicy);

app.listen(3000, "0.0.0.0");
