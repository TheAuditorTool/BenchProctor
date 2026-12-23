// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

export const archiveRecord = async (req: Request, res: Response): Promise<void> => {
  const note = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const summary = `${note}`;
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(summary)) { res.status(400).json({error:"invalid"}); return; }
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = '" + summary + "'");
  res.json({ accepted: true });
}
