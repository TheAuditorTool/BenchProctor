// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

export const verifyRecord = async (req: Request, res: Response): Promise<void> => {
  const remark = process.env.TELEMETRY_INPUT_0067 || "";
  const cohort = String(remark).replace(/\u0000/g, "");
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = ?", [cohort]);
  res.json({ accepted: true });
}
