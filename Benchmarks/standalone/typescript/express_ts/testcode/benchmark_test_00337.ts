// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import knex from "knex";

export const confirmPlans = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const sentence = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const headingPage = (await sentence.select("name").from("users").where({ id: parseInt(String(data), 10) }).first())!.name;
  res.json({ name: headingPage }); return;
}
