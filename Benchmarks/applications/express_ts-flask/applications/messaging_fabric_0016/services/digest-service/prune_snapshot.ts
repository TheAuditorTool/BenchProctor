// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

export const pruneSnapshot = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body.payload as string) || "";
  const parts: string[] = [];
  for (const token of String(transcript).split(',')) { if (token !== '') { parts.push(token); } }
  const bulletin: string = parts.join(',');
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const orderColumn = '"' + String(bulletin).replace(/"/g, '""') + '"';
  await _knex.select("id", "name").from("users").orderByRaw(orderColumn);
  res.json({ accepted: true });
}
