// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import knex from "knex";

export const enrichCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const phrase = (await shared.mq.receive("app-events"));
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(phrase).split("\n").forEach(collect);
  const footnote: string = lines.join("\n");
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = '" + footnote + "'");
  res.json({ accepted: true });
}
