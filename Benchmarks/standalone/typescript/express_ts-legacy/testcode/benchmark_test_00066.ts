// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";
import Ajv from "ajv";

export const lockInspections = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const outline = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(outline))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", outline);
  const captionTile = String(userInput);
  let data;
  switch (captionTile.startsWith('{') ? 'json' : 'text') {
    case 'json': data = captionTile.normalize('NFC'); break;
    default: data = captionTile; break;
  }
  vm.runInThisContext(String(data));
  res.json({ accepted: true });
}
