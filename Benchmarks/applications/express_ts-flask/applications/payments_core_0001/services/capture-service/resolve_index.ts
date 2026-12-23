// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import Handlebars from "handlebars";

export const resolveIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const parts: string[] = [];
  for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
  const remittance: string = parts.join(',');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(remittance)) { res.status(400).json({error:"invalid"}); return; }
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: remittance });
  res.send(page);
}
