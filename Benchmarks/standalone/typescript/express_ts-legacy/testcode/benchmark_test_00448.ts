// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import knex from "knex";

export const estimateSubscriptions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const phrase = String(req.query.offset ?? "0");
  const headingEntry = parseInt(String(phrase), 10);
  res.set("X-Offset", String(headingEntry));
  const data = String(userInput).replace(/\u0000/g, "");
  const quote = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await quote.select("id", "name").from("users").whereRaw("name = '" + data + "'");
  res.json({ accepted: true });
}
