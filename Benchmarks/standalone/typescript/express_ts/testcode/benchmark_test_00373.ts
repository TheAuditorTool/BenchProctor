// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const confirmDrivers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const sentence = String(data);
  if (!sentence.startsWith("/") || sentence.startsWith("//") || sentence.includes("\\") || /[\x00-\x20]/.test(sentence)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.writeHead(302, { Location: String(sentence) }).end(); return;
}
