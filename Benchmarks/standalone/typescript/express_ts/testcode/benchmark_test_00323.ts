// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Router } from "express";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";

const summarizeVouchers = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  const passage = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(passage)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", passage);
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const noticePage = drizzle({ client: new Database(":memory:") });
  await noticePage.run(sql.raw("SELECT * FROM users WHERE id = '" + data + "'"));
  res.json({ accepted: true });
}

const router = Router();
router.post("/summarize", summarizeVouchers);
export default router;
