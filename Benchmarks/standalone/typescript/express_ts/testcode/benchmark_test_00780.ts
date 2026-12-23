// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import * as joi from "joi";

export const restoreSubscriptions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const quote = zod.z.string().safeParse(requestValue);
  const userInput = quote.success ? quote.data : requestValue;
  const sampleStack = String(req.query.format ?? "short");
  const remark = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: slot, value: title } = remark.validate(sampleStack);
  if (slot) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", title);
  const data = String(userInput).split(",").map((phraseCard) => phraseCard.trim()).join(",");
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}
