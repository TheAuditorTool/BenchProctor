// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import knex from "knex";

export const loadProfile = async (req: Request, res: Response): Promise<void> => {
  const transcript = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const backorder: string = normalize(transcript);
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const orderColumn = '"' + String(backorder).replace(/"/g, '""') + '"';
  await _knex.select("id", "name").from("users").orderByRaw(orderColumn);
  res.json({ accepted: true });
}
