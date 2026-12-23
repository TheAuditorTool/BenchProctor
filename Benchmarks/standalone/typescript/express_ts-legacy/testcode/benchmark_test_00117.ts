// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";
import Ajv from "ajv";

const ratePickups = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const outline = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(outline);
  const userInput = outline.value;
  const sheetPage = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(sheetPage))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", sheetPage);
  const item = userInput;
  const data = (item && item.length > 0) ? item : 'default';
  const quote = drizzle(new Database(":memory:"));
  await quote.values(sql`SELECT * FROM users WHERE id = ${data}`);
  res.json({ accepted: true });
}

const router = Router();
router.post("/rate", (req: Request, res: Response, next: NextFunction): void => { ratePickups(req, res).catch(next); });
export default router;
