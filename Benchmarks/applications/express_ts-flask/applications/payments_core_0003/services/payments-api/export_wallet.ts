// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import knex from "knex";

export const exportWallet = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const notice = joi.string().validate(requestValue).value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const remittance: string = normalize(notice);
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = ?", [remittance]);
  res.json({ accepted: true });
}
