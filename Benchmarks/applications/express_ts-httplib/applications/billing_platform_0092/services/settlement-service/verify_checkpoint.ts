// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

export const verifyCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.body?.field as string) || "";
  const arrears = preface != null ? preface : '';
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = '" + arrears + "'");
  res.json({ accepted: true });
}
