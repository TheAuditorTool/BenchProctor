// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

export const mergeCaption = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const fields = new Map([["value", String(phrase)]]);
  const rendition = fields.get("value") ?? "";
  const _record = JSON.parse(rendition);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
