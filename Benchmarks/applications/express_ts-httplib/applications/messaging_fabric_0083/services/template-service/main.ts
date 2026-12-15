import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { composeTemplate } from "./template_compose";
import { loadHeader } from "./load_header";
import { summarizeBatch } from "./summarize_batch";
import { pruneSubscription } from "./prune_subscription";
import { pruneBatch } from "./prune_batch";
import { mergeReceipt } from "./merge_receipt";
import { summarizeChannel } from "./summarize_channel";
import { publishReceipt } from "./publish_receipt";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/composeTemplate", handler: route(composeTemplate) },
  { path: "/loadHeader", handler: route(loadHeader) },
  { path: "/summarizeBatch", handler: route(summarizeBatch) },
  { path: "/pruneSubscription", handler: route(pruneSubscription) },
  { path: "/pruneBatch", handler: route(pruneBatch) },
  { path: "/mergeReceipt", handler: route(mergeReceipt) },
  { path: "/summarizeChannel", handler: route(summarizeChannel) },
  { path: "/publishReceipt", handler: route(publishReceipt) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
