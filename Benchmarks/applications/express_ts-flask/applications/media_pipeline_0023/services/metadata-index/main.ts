import express, { Request, Response } from "express";
import session from "express-session";

import { indexMetadata } from "./metadata_index";
import { collectReceipt } from "./collect_receipt";
import { pruneHeader } from "./prune_header";
import { rotateIndex } from "./rotate_index";
import { annotateReceipt } from "./annotate_receipt";
import { mergeBatch } from "./merge_batch";
import { normalizeConfig } from "./normalize_config";
import { pruneBatch } from "./prune_batch";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/indexMetadata", indexMetadata);
app.post("/collectReceipt", collectReceipt);
app.post("/pruneHeader", pruneHeader);
app.post("/rotateIndex", rotateIndex);
app.post("/annotateReceipt", annotateReceipt);
app.post("/mergeBatch", mergeBatch);
app.post("/normalizeConfig", normalizeConfig);
app.post("/pruneBatch", pruneBatch);

app.listen(3000, "0.0.0.0");
