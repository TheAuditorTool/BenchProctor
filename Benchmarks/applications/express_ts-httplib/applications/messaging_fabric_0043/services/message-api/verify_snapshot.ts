// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

export const verifySnapshot = async (req: Request, res: Response): Promise<void> => {
  const caption = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const bulletin: string = normalize(caption);
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = '" + bulletin + "'");
  res.json({ accepted: true });
}
