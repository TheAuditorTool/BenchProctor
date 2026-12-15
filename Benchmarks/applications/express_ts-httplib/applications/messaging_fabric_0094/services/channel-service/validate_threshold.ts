// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import knex from "knex";

export const validateThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const remark = joi.string().validate(requestValue).value;
  const bulletin = String(remark).replace(/\u0000/g, "");
  const _coerced = parseInt(String(bulletin), 10);
  const excerpt = _coerced;
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = '" + excerpt + "'");
  res.json({ accepted: true });
}
