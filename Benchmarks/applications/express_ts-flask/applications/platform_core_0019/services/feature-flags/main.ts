import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { evaluateFlag } from "./flag_evaluate";
import { fetchBundle } from "./fetch_bundle";
import { resolveFlag } from "./resolve_flag";
import { renderBundle } from "./render_bundle";
import { verifyConfig } from "./verify_config";
import { validateQuota } from "./validate_quota";
import { validateHeader } from "./validate_header";
import { enrichFlag } from "./enrich_flag";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/evaluateFlag", route(evaluateFlag));
app.post("/fetchBundle", route(fetchBundle));
app.post("/resolveFlag", route(resolveFlag));
app.post("/renderBundle", route(renderBundle));
app.post("/verifyConfig", route(verifyConfig));
app.post("/validateQuota", route(validateQuota));
app.post("/validateHeader", route(validateHeader));
app.post("/enrichFlag", route(enrichFlag));

app.listen(3000, "0.0.0.0");
