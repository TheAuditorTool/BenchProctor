// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import knex from "knex";

export const summarizeThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const subject = joi.string().validate(requestValue).value;
  const byline = subject != null ? subject : '';
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users ORDER BY ??", [byline]);
  res.json({ accepted: true });
}
