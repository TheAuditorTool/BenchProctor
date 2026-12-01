import express, { Request, Response } from "express";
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

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/evaluateFlag", evaluateFlag);
app.post("/fetchBundle", fetchBundle);
app.post("/resolveFlag", resolveFlag);
app.post("/renderBundle", renderBundle);
app.post("/verifyConfig", verifyConfig);
app.post("/validateQuota", validateQuota);
app.post("/validateHeader", validateHeader);
app.post("/enrichFlag", enrichFlag);

app.listen(3000, "0.0.0.0");
