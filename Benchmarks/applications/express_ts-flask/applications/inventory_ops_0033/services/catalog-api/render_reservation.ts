// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

export const renderReservation = async (req: Request, res: Response): Promise<void> => {
  const citation = ((req as any).files?.[0]?.originalname as string) || "";
  const [backorder] = String(citation).split(',');
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = '" + backorder + "'");
  res.json({ accepted: true });
}
