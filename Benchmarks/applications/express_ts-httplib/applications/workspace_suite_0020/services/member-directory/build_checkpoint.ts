// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

export const buildCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body?.field as string) || "";
  const excerpt = String(heading).replace(/\u0000/g, "");
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = ?", [excerpt]);
  res.json({ accepted: true });
}
