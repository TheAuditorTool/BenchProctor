// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import knex from "knex";

export const summarizeProfile = async (req: Request, res: Response): Promise<void> => {
  const headline = fs.readFileSync("/tmp/data", "utf8");
  let persona;
  try { persona = JSON.parse(headline).value || ""; }
  catch (e) { persona = String(headline); }
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex("users").whereRaw("id = ?", [persona]);
  res.json({ accepted: true });
}
