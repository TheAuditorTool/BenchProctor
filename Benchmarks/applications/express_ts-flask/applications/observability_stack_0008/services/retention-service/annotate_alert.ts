// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import knex from "knex";

export const annotateAlert = async (req: Request, res: Response): Promise<void> => {
  const preface = fs.readFileSync("/tmp/data", "utf8");
  let gauge;
  try { gauge = JSON.parse(preface).value || ""; }
  catch (e) { gauge = String(preface); }
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(gauge)) { res.status(400).json({error:"invalid"}); return; }
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = '" + gauge + "'");
  res.json({ accepted: true });
}
