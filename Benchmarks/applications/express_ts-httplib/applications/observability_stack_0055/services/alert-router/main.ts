import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { routeAlert } from "./alert_route";
import { renderDigest } from "./render_digest";
import { publishRoster } from "./publish_roster";
import { auditConfig } from "./audit_config";
import { enrichSample } from "./enrich_sample";
import { publishMetric } from "./publish_metric";
import { mergeRoster } from "./merge_roster";
import { archiveDigest } from "./archive_digest";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/routeAlert").post(routeAlert);
app.route("/renderDigest").post(renderDigest);
app.route("/publishRoster").post(publishRoster);
app.route("/auditConfig").post(auditConfig);
app.route("/enrichSample").post(enrichSample);
app.route("/publishMetric").post(publishMetric);
app.route("/mergeRoster").post(mergeRoster);
app.route("/archiveDigest").post(archiveDigest);

app.listen(3000, "0.0.0.0");
