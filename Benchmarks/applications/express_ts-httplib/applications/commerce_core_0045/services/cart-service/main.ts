import express, { Request, Response } from "express";
import session from "express-session";

import { updateCart } from "./cart_update";
import { exportFulfillment } from "./export_fulfillment";
import { validateManifest } from "./validate_manifest";
import { renderConfig } from "./render_config";
import { auditBundle } from "./audit_bundle";
import { resolveLedger } from "./resolve_ledger";
import { compactPolicy } from "./compact_policy";
import { normalizeConfig } from "./normalize_config";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/updateCart").post(updateCart);
app.route("/exportFulfillment").post(exportFulfillment);
app.route("/validateManifest").post(validateManifest);
app.route("/renderConfig").post(renderConfig);
app.route("/auditBundle").post(auditBundle);
app.route("/resolveLedger").post(resolveLedger);
app.route("/compactPolicy").post(compactPolicy);
app.route("/normalizeConfig").post(normalizeConfig);

app.listen(3000, "0.0.0.0");
