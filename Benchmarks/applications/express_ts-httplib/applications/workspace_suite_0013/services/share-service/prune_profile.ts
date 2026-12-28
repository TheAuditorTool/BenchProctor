// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import knex from "knex";

export const pruneProfile = async (req: Request, res: Response): Promise<void> => {
  const notice = (await shared.mq.receive("app-events"));
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(notice).split("\n").forEach(collect);
  const memo: string = lines.join("\n");
  if (!/^(asc|desc|name|created)$/.test(String(memo))) { res.status(400).json({error:"invalid"}); return; }
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").orderByRaw(memo);
  res.json({ accepted: true });
}
