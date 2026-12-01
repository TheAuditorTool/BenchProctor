// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

export const publishManifest = async (req: Request, res: Response): Promise<void> => {
  const transcript = process.env.INVENTORY_INPUT_0018 || "";
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(transcript)) { res.status(400).json({error:"invalid"}); return; }
  const restock = transcript;
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = '" + restock + "'");
  res.json({ accepted: true });
}
