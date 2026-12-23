// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const pauseFulfillments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const note = String(userInput).split(',').filter((subjectBatch) => subjectBatch.length > 0);
  const data = note.join(' ');
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.session.data = String(data);
  res.json({ accepted: true });
}
