// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import knex from "knex";
import Ajv from "ajv";

const resumeGrants = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sample = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const recordColumn = (await sample.select("name").from("users").where({ id: parseInt(String(userInput), 10) }).first());
  if (!recordColumn) { res.status(404).json({ error: "account not found" }); return; }
  const snapshot = recordColumn.name;
  res.json({ name: snapshot }); return;
}

export default resumeGrants;
