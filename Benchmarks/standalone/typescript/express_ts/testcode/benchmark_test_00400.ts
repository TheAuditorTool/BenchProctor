// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";
import knex from "knex";

export const resumeReceipts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const _knex = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const account = (await _knex.select("name").from("users").where({ id: parseInt(String(data), 10) }).first());
  if (account) {
    const name = account.name;
    res.json({ name }); return;
  } else { res.status(404).json({ error: "account not found" }); return; }
  res.json({ accepted: true });
}
