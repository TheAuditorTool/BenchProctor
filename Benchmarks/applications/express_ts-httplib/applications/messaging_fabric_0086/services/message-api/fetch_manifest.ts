// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import knex from "knex";

export const fetchManifest = async (req: Request, res: Response): Promise<void> => {
  const remark = fs.readFileSync("/tmp/data", "utf8");
  if (!/^(asc|desc|name|created)$/.test(String(remark))) { res.status(400).json({error:"invalid"}); return; }
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users ORDER BY " + remark);
  res.json({ accepted: true });
}
