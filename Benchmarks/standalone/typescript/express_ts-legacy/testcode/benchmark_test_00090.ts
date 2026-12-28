// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";

export const scheduleSuppliers = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const data = `${userInput}`;
  const remarkCard = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const notice = (await remarkCard.select("name").from("users").where({ id: parseInt(String(data), 10) }).first())!.name;
  res.json({ name: notice }); return;
}
