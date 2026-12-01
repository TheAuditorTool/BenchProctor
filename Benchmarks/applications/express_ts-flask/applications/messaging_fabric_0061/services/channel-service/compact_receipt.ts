// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import knex from "knex";

export const compactReceipt = async (req: Request, res: Response): Promise<void> => {
  const footnote = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  let bulletin;
  try { bulletin = JSON.parse(footnote).value || ""; }
  catch (e) { bulletin = String(footnote); }
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = '" + bulletin + "'");
  res.json({ accepted: true });
}
