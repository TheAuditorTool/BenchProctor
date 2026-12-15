import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { manageSubscription } from "./subscription_manage";
import { rotatePolicy } from "./rotate_policy";
import { publishDelivery } from "./publish_delivery";
import { exportSubscription } from "./export_subscription";
import { collectThreshold } from "./collect_threshold";
import { resolveSchedule } from "./resolve_schedule";
import { reconcileReport } from "./reconcile_report";
import { verifyRoster } from "./verify_roster";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/manageSubscription", handler: route(manageSubscription) },
  { path: "/rotatePolicy", handler: route(rotatePolicy) },
  { path: "/publishDelivery", handler: route(publishDelivery) },
  { path: "/exportSubscription", handler: route(exportSubscription) },
  { path: "/collectThreshold", handler: route(collectThreshold) },
  { path: "/resolveSchedule/:id", handler: route(resolveSchedule) },
  { path: "/reconcileReport", handler: route(reconcileReport) },
  { path: "/verifyRoster", handler: route(verifyRoster) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
