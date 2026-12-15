// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { NextFunction, Router } from "express";
import Database from "better-sqlite3";

const mergeLeads = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  const _coerced = parseInt(String(data), 10);
  const parsedId = _coerced;
  const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + parsedId + "'").all();
  res.json({ accepted: true });
}

const router = Router();
router.post("/merge", (req: Request, res: Response, next: NextFunction): void => { mergeLeads(req, res).catch(next); });
export default router;
