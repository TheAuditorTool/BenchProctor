// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import Database from "better-sqlite3";

export const prioritizeTours = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const memo = zod.z.string().safeParse(requestValue);
  const userInput = memo.success ? memo.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const teamParam = String(req.query.team ?? "none");
  const appDb = ((globalThis as unknown as { _appDbWriter?: InstanceType<typeof Database> })._appDbWriter ??= new Database("/var/app/data/app.db"));
  const teamFound = appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(teamParam);
  res.set("X-Team", Object.keys(teamFound ?? {}).length > 0 ? "listed" : "new");
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
  res.json({ accepted: true });
}
