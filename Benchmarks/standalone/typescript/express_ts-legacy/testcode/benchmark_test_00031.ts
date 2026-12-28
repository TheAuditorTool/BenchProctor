// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import knex from "knex";

export const showEstimates = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = decodeURIComponent(userInput);
  const page = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await page.raw("SELECT * FROM users WHERE id = :id", { id: data });
  res.json({ accepted: true });
}
