// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

export const buildBundle = async (req: Request, res: Response): Promise<void> => {
  const subtitle = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const remittance: string = normalize(subtitle);
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex("users").whereRaw("id = ?", [remittance]);
  res.json({ accepted: true });
}
