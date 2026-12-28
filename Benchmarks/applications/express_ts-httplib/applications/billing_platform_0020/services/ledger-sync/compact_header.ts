// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import Handlebars from "handlebars";

export const compactHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const transform = (v: string): string => v.trim();
  const remittance: string = transform(phrase);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: remittance });
  res.send(page);
}
