// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import knex from "knex";

export const summarizeThreshold = async (req: Request, res: Response): Promise<void> => {
  const caption = fs.readFileSync("/tmp/data", "utf8");
  const bulletin = String(caption).replace(/\u0000/g, "");
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = '" + bulletin + "'");
  res.json({ accepted: true });
}
