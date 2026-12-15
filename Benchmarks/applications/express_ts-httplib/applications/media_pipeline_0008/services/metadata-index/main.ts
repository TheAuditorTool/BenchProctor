import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { indexMetadata } from "./metadata_index";
import { verifyThreshold } from "./verify_threshold";
import { rotateSnapshot } from "./rotate_snapshot";
import { exportWindow } from "./export_window";
import { loadReport } from "./load_report";
import { exportProfile } from "./export_profile";
import { fetchDigest } from "./fetch_digest";
import { resolveDigest } from "./resolve_digest";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/indexMetadata", route(indexMetadata));
app.post("/verifyThreshold/:id", route(verifyThreshold));
app.post("/rotateSnapshot", route(rotateSnapshot));
app.post("/exportWindow", route(exportWindow));
app.post("/loadReport", route(loadReport));
app.post("/exportProfile", route(exportProfile));
app.post("/fetchDigest", route(fetchDigest));
app.post("/resolveDigest", route(resolveDigest));

app.listen(3000, "0.0.0.0");
