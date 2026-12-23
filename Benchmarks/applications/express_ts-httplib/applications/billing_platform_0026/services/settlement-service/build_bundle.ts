// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import knex from "knex";

export const buildBundle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const subtitle = joi.string().validate(requestValue).value;
  const transform = (v: string): string => v.trim();
  const remittance: string = transform(subtitle);
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(remittance)) { res.status(400).json({error:"invalid"}); return; }
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = '" + remittance + "'");
  res.json({ accepted: true });
}
