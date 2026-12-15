// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

export const pruneSnapshot = async (req: Request, res: Response): Promise<void> => {
  const transcript = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const bulletin = String(transcript).replace(/\u0000/g, "");
  const _coerced = parseInt(String(bulletin), 10);
  const caption = _coerced;
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = '" + caption + "'");
  res.json({ accepted: true });
}
