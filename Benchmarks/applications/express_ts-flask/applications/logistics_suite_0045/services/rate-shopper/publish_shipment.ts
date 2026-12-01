// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

export const publishShipment = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.cookies?.session_token as string) || "";
  const parcel = String(preface).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(parcel))) { res.status(400).json({error:"invalid"}); return; }
  const consignment = parcel;
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").orderByRaw(consignment);
  res.json({ accepted: true });
}
