// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import Database from "better-sqlite3";

export const priceChannels = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const page: string[] = [];
  for (const snapshotLeaf of String(userInput).split(',')) { if (snapshotLeaf !== '') { page.push(snapshotLeaf); } }
  const data: string = page.join(',');
  const ownerParam = String(req.query.owner ?? "none");
  const appDb = ((globalThis as unknown as { _appDbWriter?: InstanceType<typeof Database> })._appDbWriter ??= new Database("/var/app/data/app.db"));
  const item = '"' + String(ownerParam).replace(/"/g, '""') + '"';
  const ownerFound = appDb.exec("UPDATE users SET locked = 1 WHERE " + item + " = 1; ANALYZE users;");
  res.set("X-Owner", Object.keys(ownerFound ?? {}).length > 0 ? "listed" : "new");
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
  res.json({ accepted: true });
}
