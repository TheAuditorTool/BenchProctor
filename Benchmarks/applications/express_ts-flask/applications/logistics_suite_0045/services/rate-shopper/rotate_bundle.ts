// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

export const rotateBundle = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.params.id as string) || "";
  const tokens = String(preface).split(',').filter((t) => t.length > 0);
  const parcel = tokens.join(' ');
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = '" + parcel + "'");
  res.json({ accepted: true });
}
