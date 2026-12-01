// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

export const pruneDelivery = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.params.id as string) || "";
  const bulletin = memo != null ? memo : '';
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = '" + bulletin + "'");
  res.json({ accepted: true });
}
