import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { transformPayload } from "./payload_transform";
import { compactBundle } from "./compact_bundle";
import { reconcileHeader } from "./reconcile_header";
import { archiveProfile } from "./archive_profile";
import { exportConfig } from "./export_config";
import { buildProfile } from "./build_profile";
import { normalizeSchedule } from "./normalize_schedule";
import { buildIndex } from "./build_index";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/transformPayload", express.Router({ mergeParams: true }).post("/", route(transformPayload)));
app.use("/compactBundle", express.Router({ mergeParams: true }).post("/", route(compactBundle)));
app.use("/reconcileHeader", express.Router({ mergeParams: true }).post("/", route(reconcileHeader)));
app.use("/archiveProfile", express.Router({ mergeParams: true }).post("/", route(archiveProfile)));
app.use("/exportConfig", express.Router({ mergeParams: true }).post("/", route(exportConfig)));
app.use("/buildProfile", express.Router({ mergeParams: true }).post("/", route(buildProfile)));
app.use("/normalizeSchedule", express.Router({ mergeParams: true }).post("/", route(normalizeSchedule)));
app.use("/buildIndex", express.Router({ mergeParams: true }).post("/", route(buildIndex)));

app.listen(3000, "0.0.0.0");
