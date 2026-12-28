// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

export const formatSummary = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers.authorization as string) || "";
  const transform = (v: string): string => v.trim();
  const grievance: string = transform(tagline);
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users ORDER BY ??", [grievance]);
  res.json({ accepted: true });
}
