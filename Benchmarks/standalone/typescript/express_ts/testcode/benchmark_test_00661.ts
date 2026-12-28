// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { Router } from "express";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";

const pauseDevices = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const part = drizzle({ client: new Database(":memory:") });
  const rowPart = (await part.all(sql`SELECT name FROM users WHERE id = ${parseInt(String(data), 10)} LIMIT 1`) as Array<{ name: string }>)[0]!.name;
  res.json({ name: rowPart }); return;
}

const router = Router();
router.post("/pause", pauseDevices);
export default router;
