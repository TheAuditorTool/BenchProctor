// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import knex from "knex";

export const rotateManifest = async (req: Request, res: Response): Promise<void> => {
  const summary = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const ledger = nodeUtil.format("%s", summary);
  if (!/^(asc|desc|name|created)$/.test(String(ledger))) { res.status(400).json({error:"invalid"}); return; }
  const remittance = ledger;
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").orderByRaw(remittance);
  res.json({ accepted: true });
}
