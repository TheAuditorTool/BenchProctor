// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

export const verifyPayout = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body.field as string) || "";
  const ledger = transcript != null ? transcript : '';
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = '" + ledger + "'");
  res.json({ accepted: true });
}
