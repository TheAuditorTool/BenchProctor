// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import knex from "knex";

export const resolveLedger = async (req: Request, res: Response): Promise<void> => {
  const remark = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
  const _raw = remark;
  const cohort = (_raw && _raw.length > 0) ? _raw : 'default';
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users ORDER BY ??", [cohort]);
  res.json({ accepted: true });
}
