import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { indexMetadata } from "./metadata_index";
import { collectReceipt } from "./collect_receipt";
import { pruneHeader } from "./prune_header";
import { buildWindow } from "./build_window";
import { pruneReceipt } from "./prune_receipt";
import { publishProfile } from "./publish_profile";
import { publishCaption } from "./publish_caption";
import { summarizeProfile } from "./summarize_profile";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/indexMetadata", indexMetadata);
app.post("/collectReceipt", collectReceipt);
app.post("/pruneHeader", pruneHeader);
app.post("/buildWindow", buildWindow);
app.post("/pruneReceipt", pruneReceipt);
app.post("/publishProfile", publishProfile);
app.post("/publishCaption", publishCaption);
app.post("/summarizeProfile", summarizeProfile);

app.listen(3000, "0.0.0.0");
