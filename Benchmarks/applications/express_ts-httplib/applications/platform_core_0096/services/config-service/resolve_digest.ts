// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

export const resolveDigest = async (req: Request, res: Response): Promise<void> => {
  const phrase = process.env.PLATFORM_INPUT_0096 || "";
  const handshake = String(phrase).replace(/\u0000/g, "");
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = ?", [handshake]);
  res.json({ accepted: true });
}
