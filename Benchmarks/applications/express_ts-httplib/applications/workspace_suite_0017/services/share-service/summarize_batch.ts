// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import knex from "knex";

export const summarizeBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const phrase = joi.string().validate(requestValue).value;
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(phrase)) { res.status(400).json({error:"invalid"}); return; }
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = '" + phrase + "'");
  res.json({ accepted: true });
}
