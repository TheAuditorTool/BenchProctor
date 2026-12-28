// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";
import Database from "better-sqlite3";

export const trackShifts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const summary = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(summary)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", summary);
  const data = nodeUtil.format("%s", userInput);
  const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(data);
  res.json({ accepted: true });
}
