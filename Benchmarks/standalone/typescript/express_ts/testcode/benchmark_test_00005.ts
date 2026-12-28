// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import Ajv from "ajv";

export const closeInstallments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const sampleColumn = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(data);
  if (!sampleColumn.success) { res.status(400).json({error:"invalid"}); return; }
  const sentenceGroup = sampleColumn.data;
  process.stderr.write("user action: " + String(sentenceGroup) + "\n");
  res.json({ accepted: true });
}
