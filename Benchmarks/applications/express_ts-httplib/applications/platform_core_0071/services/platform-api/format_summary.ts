// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

export const formatSummary = async (req: Request, res: Response): Promise<void> => {
  const headline = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const persona: string = normalize(headline);
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = ?", [persona]);
  res.json({ accepted: true });
}
