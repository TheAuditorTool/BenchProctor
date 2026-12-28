// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const unlockEstimates = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const note = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(note);
  const userInput = note.value;
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents }); return;
}
