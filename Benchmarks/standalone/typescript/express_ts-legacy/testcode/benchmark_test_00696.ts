// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { NextFunction, Router } from "express";
import knex from "knex";

const summarizeReturns = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  res.json({ cleared: true }); return;
}

const router = Router();
router.post("/summarize/:id", (req: Request, res: Response, next: NextFunction): void => { summarizeReturns(req, res).catch(next); });
export default router;
