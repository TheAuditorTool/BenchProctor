// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import * as joi from "joi";

const duplicateRegistrations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const column = zod.z.string().safeParse(requestValue);
  const userInput = column.success ? column.data : requestValue;
  const segmentCard = String(req.query.format ?? "short");
  const quote = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: remark, value: excerpt } = quote.validate(segmentCard);
  if (remark) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", excerpt);
  const data = String(userInput).split(",").map((fieldBlock) => fieldBlock.trim()).join(",");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

export default duplicateRegistrations;
