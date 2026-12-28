// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import Handlebars from "handlebars";

export const verifyTicket = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const heading = _requestDoc.value;
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(heading)) { res.status(400).json({error:"invalid"}); return; }
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: heading });
  res.send(page);
}
