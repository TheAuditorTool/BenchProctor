import express, { Request, Response } from "express";
import session from "express-session";

import { indexDocument } from "./search_index";
import { resolveConfig } from "./resolve_config";
import { mergeIndex } from "./merge_index";
import { normalizeProfile } from "./normalize_profile";
import { renderConversion } from "./render_conversion";
import { pruneIndex } from "./prune_index";
import { pruneSnapshot } from "./prune_snapshot";
import { verifyThreshold } from "./verify_threshold";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/indexDocument", indexDocument);
app.post("/resolveConfig/:id", resolveConfig);
app.post("/mergeIndex", mergeIndex);
app.post("/normalizeProfile", normalizeProfile);
app.post("/renderConversion", renderConversion);
app.post("/pruneIndex", pruneIndex);
app.post("/pruneSnapshot", pruneSnapshot);
app.post("/verifyThreshold", verifyThreshold);

app.listen(3000, "0.0.0.0");
