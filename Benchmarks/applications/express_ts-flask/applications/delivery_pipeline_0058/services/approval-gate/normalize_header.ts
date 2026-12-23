// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

export const normalizeHeader = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.body?.field as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(footnote).split("\n").forEach(collect);
  const summary: string = lines.join("\n");
  const excerpt = parseInt(String(summary), 10);
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = '" + excerpt + "'");
  res.json({ accepted: true });
}
