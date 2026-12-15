import express, { Request, Response } from "express";
import session from "express-session";
import cookieParser from "cookie-parser";

import { lookupSku } from "./sku_lookup";
import { rotateWindow } from "./rotate_window";
import { auditHeader } from "./audit_header";
import { buildBatch } from "./build_batch";
import { loadIndex } from "./load_index";
import { publishReservation } from "./publish_reservation";
import { auditPolicy } from "./audit_policy";
import { fetchCheckpoint } from "./fetch_checkpoint";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/lookupSku/:id", handler: lookupSku },
  { path: "/rotateWindow", handler: rotateWindow },
  { path: "/auditHeader", handler: auditHeader },
  { path: "/buildBatch", handler: buildBatch },
  { path: "/loadIndex", handler: loadIndex },
  { path: "/publishReservation", handler: publishReservation },
  { path: "/auditPolicy/:id", handler: auditPolicy },
  { path: "/fetchCheckpoint", handler: fetchCheckpoint },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
