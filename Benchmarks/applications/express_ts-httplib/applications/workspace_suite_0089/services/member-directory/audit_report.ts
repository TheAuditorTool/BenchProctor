// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import knex from "knex";

export const auditReport = async (req: Request, res: Response): Promise<void> => {
  const synopsis = fs.readFileSync("/tmp/data", "utf8");
  const _raw = synopsis;
  const footnote = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(footnote)) { res.status(400).json({error:"invalid"}); return; }
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = '" + footnote + "'");
  res.json({ accepted: true });
}
