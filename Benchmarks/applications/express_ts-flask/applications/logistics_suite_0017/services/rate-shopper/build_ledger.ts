// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import knex from "knex";

export const buildLedger = async (req: Request, res: Response): Promise<void> => {
  const heading = fs.readFileSync("/tmp/data", "utf8");
  const tokens = String(heading).split(',').filter((t) => t.length > 0);
  const parcel = tokens.join(' ');
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = ?", [parcel]);
  res.json({ accepted: true });
}
