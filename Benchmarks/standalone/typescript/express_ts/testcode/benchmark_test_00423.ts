// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const extendTickets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const outline = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(outline))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", outline);
  const data = `${userInput}`;
  new Function("return (" + String(data) + ");")();
  res.json({ accepted: true });
}
