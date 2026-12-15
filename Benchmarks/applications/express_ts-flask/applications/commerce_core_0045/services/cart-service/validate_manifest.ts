// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";
import { createClient } from "redis";

export const validateManifest = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const heading = (await _cache.get("user_data")) || "";
  const backorder = Buffer.from(heading, "base64").toString();
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = '" + backorder + "'");
  res.json({ accepted: true });
}
