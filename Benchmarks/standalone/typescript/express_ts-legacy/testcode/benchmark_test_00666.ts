// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import { Script } from "node:vm";

export const tallyPeriods = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fragment = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(fragment))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", fragment);
  const noteLeaf: string[] = [];
  noteLeaf.push(String(userInput));
  const data = noteLeaf.join("");
  new Script(String(data)).runInNewContext({ Math });
  res.json({ accepted: true });
}
