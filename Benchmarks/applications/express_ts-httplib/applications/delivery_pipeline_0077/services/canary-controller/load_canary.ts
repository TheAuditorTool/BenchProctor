// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

export const loadCanary = async (req: Request, res: Response): Promise<void> => {
  const quotation = process.env.DELIVERY_INPUT_0077 || "";
  const _raw = quotation;
  const transcript = (_raw && _raw.length > 0) ? _raw : 'default';
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex("users").whereRaw("id = ?", [transcript]);
  res.json({ accepted: true });
}
