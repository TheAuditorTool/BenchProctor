// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import knex from "knex";

export const loadThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const passage = joi.string().validate(requestValue).value;
  let rendition;
  try { rendition = JSON.parse(passage).value || ""; }
  catch (e) { rendition = String(passage); }
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const orderColumn = '"' + String(rendition).replace(/"/g, '""') + '"';
  await _knex.select("id", "name").from("users").orderByRaw(orderColumn);
  res.json({ accepted: true });
}
