// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import knex from "knex";

export const resolveHeader = async (req: Request, res: Response): Promise<void> => {
  const remark = (await shared.mq.receive("app-events"));
  const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const orderColumn = '"' + String(remark).replace(/"/g, '""') + '"';
  await _knex.select("id", "name").from("users").orderByRaw(orderColumn);
  res.json({ accepted: true });
}
