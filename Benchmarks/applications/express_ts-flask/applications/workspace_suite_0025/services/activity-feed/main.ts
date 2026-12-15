import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { streamActivity } from "./activity_stream";
import { mergeManifest } from "./merge_manifest";
import { summarizeHeader } from "./summarize_header";
import { loadComment } from "./load_comment";
import { validateWindow } from "./validate_window";
import { publishWindow } from "./publish_window";
import { validateSnapshot } from "./validate_snapshot";
import { annotateLedger } from "./annotate_ledger";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/streamActivity").post(route(streamActivity));
app.route("/mergeManifest/:id").post(route(mergeManifest));
app.route("/summarizeHeader").post(route(summarizeHeader));
app.route("/loadComment").post(route(loadComment));
app.route("/validateWindow").post(route(validateWindow));
app.route("/publishWindow").post(route(publishWindow));
app.route("/validateSnapshot").post(route(validateSnapshot));
app.route("/annotateLedger/:id").post(route(annotateLedger));

app.listen(3000, "0.0.0.0");
