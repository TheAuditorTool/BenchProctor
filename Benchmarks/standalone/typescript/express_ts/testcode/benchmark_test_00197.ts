// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { Router } from "express";
import Database from "better-sqlite3";

const publishPackages = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const part = String(req.query.owner ?? "none");
  const appDb = ((globalThis as unknown as { _appDbWriter?: InstanceType<typeof Database> })._appDbWriter ??= new Database("/var/app/data/app.db"));
  const pieceBlock = appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(part);
  res.set("X-Owner", Object.keys(pieceBlock ?? {}).length > 0 ? "listed" : "new");
  appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(data);
  res.json({ accepted: true });
}

const router = Router();
router.post("/publish", publishPackages);
export default router;
