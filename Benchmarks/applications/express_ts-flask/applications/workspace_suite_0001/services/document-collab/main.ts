import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { editDocument } from "./document_edit";
import { annotateHeader } from "./annotate_header";
import { exportRoster } from "./export_roster";
import { loadRoster } from "./load_roster";
import { buildProfile } from "./build_profile";
import { validatePolicy } from "./validate_policy";
import { rotateConfig } from "./rotate_config";
import { annotateMembership } from "./annotate_membership";

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req: Request, res: Response, next: NextFunction): void => {
  const site = req.get("Sec-Fetch-Site");
  const origin = req.get("Origin");
  const host = req.get("Host");
  const foreign = site ? site === "cross-site" : Boolean(origin) && origin !== `https://${host}` && origin !== `http://${host}`;
  if (foreign && req.method !== "GET" && req.method !== "HEAD") {
    res.status(403).json({ error: "cross-site request refused" });
    return;
  }
  next();
};

const app = express();
app.use(limiter);
app.use(sameSite);
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/editDocument", express.Router({ mergeParams: true }).post("/", route(editDocument)));
app.use("/annotateHeader", express.Router({ mergeParams: true }).post("/", route(annotateHeader)));
app.use("/exportRoster", express.Router({ mergeParams: true }).post("/", route(exportRoster)));
app.use("/loadRoster", express.Router({ mergeParams: true }).post("/", route(loadRoster)));
app.use("/buildProfile", express.Router({ mergeParams: true }).post("/", route(buildProfile)));
app.use("/validatePolicy", express.Router({ mergeParams: true }).post("/", route(validatePolicy)));
app.use("/rotateConfig", express.Router({ mergeParams: true }).post("/", route(rotateConfig)));
app.use("/annotateMembership", express.Router({ mergeParams: true }).post("/", route(annotateMembership)));

app.listen(3000, "0.0.0.0");
