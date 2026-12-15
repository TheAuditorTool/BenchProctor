// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import Handlebars from "handlebars";

export const validateThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const footnote = _requestDoc.value;
  const montage = footnote != null ? footnote : '';
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: montage });
  res.send(page);
}
