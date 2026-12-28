// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { NextFunction, Router } from "express";
import Handlebars from "handlebars";

const reconcileVehicles = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reconcileVehicles"])).rows[0]?.value ?? "");
  function condenseCard(entry: string): string { return entry.normalize("NFC"); }
  const data: string = condenseCard(userInput);
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  res.send(page);
}

const storeReconcileVehicles = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reconcileVehicles", draft]);
  res.json({ saved: true });
};

const router = Router();
router.post("/reconcile", (req: Request, res: Response, next: NextFunction): void => { reconcileVehicles(req, res).catch(next); });
router.post("/reconcile/draft", (req: Request, res: Response, next: NextFunction): void => { storeReconcileVehicles(req, res).catch(next); });
export default router;
