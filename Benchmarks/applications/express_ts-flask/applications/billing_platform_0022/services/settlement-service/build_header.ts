// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

export const buildHeader = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.body.field as string) || "";
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(memo)) { res.status(400).json({error:"invalid"}); return; }
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = '" + memo + "'");
  res.json({ accepted: true });
}
