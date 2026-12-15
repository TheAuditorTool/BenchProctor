import express, { NextFunction, Request, Response } from "express";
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

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/routeTicket", express.Router({ mergeParams: true }).post("/", route(routeTicket)));
app.use("/validateLedger", express.Router({ mergeParams: true }).post("/", route(validateLedger)));
app.use("/renderBundle", express.Router({ mergeParams: true }).post("/", route(renderBundle)));
app.use("/renderProfile", express.Router({ mergeParams: true }).post("/", route(renderProfile)));
app.use("/verifySummary", express.Router({ mergeParams: true }).post("/", route(verifySummary)));
app.use("/buildManifest", express.Router({ mergeParams: true }).post("/", route(buildManifest)));
app.use("/summarizeSurvey/:id", express.Router({ mergeParams: true }).post("/", route(summarizeSurvey)));
app.use("/annotatePolicy", express.Router({ mergeParams: true }).post("/", route(annotatePolicy)));

app.listen(3000, "0.0.0.0");
