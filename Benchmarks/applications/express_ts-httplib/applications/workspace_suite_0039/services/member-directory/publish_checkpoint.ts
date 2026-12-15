// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

export const publishCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const headline = process.env.WORKSPACE_INPUT_0039 || "";
  const heading = headline != null ? headline : '';
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(heading)) { res.status(400).json({error:"invalid"}); return; }
  const footnote = heading;
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = '" + footnote + "'");
  res.json({ accepted: true });
}
