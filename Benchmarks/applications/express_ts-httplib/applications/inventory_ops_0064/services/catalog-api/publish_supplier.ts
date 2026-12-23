// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

export const publishSupplier = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.body?.field as string) || "";
  const transform = (v: string): string => v.trim();
  const restock: string = transform(caption);
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const orderColumn = '"' + String(restock).replace(/"/g, '""') + '"';
  await _knex.select("id", "name").from("users").orderByRaw(orderColumn);
  res.json({ accepted: true });
}
